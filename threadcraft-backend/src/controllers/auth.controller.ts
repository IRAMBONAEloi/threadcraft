import bcrypt from 'bcryptjs';
import { Request, Response, NextFunction } from "express";
import * as authService from '../services/auth.service';
import {registerSchema, loginSchema} from '../schemas/auth.schema';
import {UnauthorizedError, ValidationError, BadRequestError} from '../utils/errors';
import {AuthRequest} from '../middleware/auth';
import { signToken } from "../utils/jwt";
import { prisma } from "../config/database";




export async function register (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> {
    try{
        const validation =  registerSchema.safeParse(req.body);

        if (!validation.success) {
            const errors: Record<string, string[]> = {};
            validation.error.issues.forEach((err) => {
                const path = err.path.join('.');
                if (!errors[path]) errors[path] = [];
                errors[path].push(err.message);
            });

            throw new ValidationError('Validation failed', errors);
        }


        const {user, token} = await authService.registerUser(validation.data);

        res.status(201).json({
            success:true,
            data: {user, token},
        });
    }catch (error){
        next(error);
    }
}



export async function login (
    req:Request,
    res: Response,
    next: NextFunction
):Promise<void> {
    try{
        const validation = loginSchema.safeParse(req.body);

        if (!validation.success){
            const errors: Record<string, string[]> ={};
            validation.error.issues.forEach((err) =>{
                const path = err.path.join('.');
                if (!errors[path]) errors[path] = [];
                errors[path].push(err.message);
            });

            throw new ValidationError('Validation failed', errors);
        }
        const sessionId = req.headers['x-session-id'] as string | undefined;
        const  result = await authService.loginUser(validation.data, sessionId);


        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

export async function adminLogin(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try{
        const validation = loginSchema.safeParse(req.body);

        if(!validation.success) {
            const errors: Record<string, string[]> = {};
            validation.error.issues.forEach((err)=> {
                const path = err.path.join('.');
                if (!errors[path]) errors[path] = []; 
            });

            throw new ValidationError('Validation failed', errors);
        }

        const result = await authService.adminLoginUser(validation.data);

        res.status(200).json({
            success: true,
            data: result,
        });
    }catch (error) {
        next(error);
    }
}


export async function getMe(
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void>  {
    try{
        if(!req.user) {
            throw new Error ('User not attached to request');
        }


        const user = await authService.getUserById(req.user.id);

        res.status(200).json({
            success: true,
            data:( user ),
        });
    } catch (error) {
        next( error)

        }
}

export async function googleCallback (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try{
        const passportUser = req.user ;


        if (!passportUser) {
            res.status(200).json({
                success: false, 
                error: { message: 'Google authentication failed', code: 401}
            });
            return;
        }



        const user = await prisma.user.findUnique({
            where: { id: passportUser.id },
        });

        if (!user) {
            res.status(401).json({ success: false, error:  { message: 'User not found', code: 401}});
            return;
        }


        const token = signToken ({
            userId: user.id,
            role: user.role,
            tokenVersion: user.tokenVersion,
        });




        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
        res.redirect(`${frontendUrl}/auth/callback?token=${token}`);
    } catch (error) {
        next(error);
    }
}



export async function logout(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        if(!req.user) throw new UnauthorizedError('Not authenticated');
        await authService.logoutUser(req.user.id);
        res.status(200).json({
            success: true,
            data: { message: 'Logged out from all devices'}
        });
    } catch (error) {
        next(error);
    }
}


export async function setup2FA(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) : Promise<void> {
    try {
        if (!req.user) {
            throw new UnauthorizedError('Not authenticated');
        } 
        const result = await authService.generate2FASecret(req.user.id);
        res.status(200).json({
            success: true, 
            data: result,
        });
    }
    catch (error){
        next(error);
    }
}


export async function verifyEmailOtp(
    req: Request,
    res: Response,
    next: NextFunction,
) : Promise<void>{
    try{
        const {userId, code } = req.body;

        if(!userId || !code){
            throw new BadRequestError('userId and code are required');
        }
        const sessionId = req.headers['x-session-id'] as string | undefined;
        const result = await authService.verifyEmailOtp(userId, code, sessionId);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error){
        next(error);
    }
}

export async function changePassword(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user?.id;

    if (!userId) throw new UnauthorizedError('Not authenticated');
    if (!currentPassword || !newPassword) throw new BadRequestError('Both fields are required');

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.passwordHash) throw new UnauthorizedError('User not found');

    const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isValid) throw new UnauthorizedError('Incorrect current password');

    const newHash = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: userId },
      data: { 
        passwordHash: newHash,
        tokenVersion: { increment: 1 } 
      },
    });

    res.status(200).json({ success: true, message: 'Password updated successfully.' });
  } catch (error) {
    next(error);
  }
}