import { Request, Response, NextFunction } from "express";
import * as staffService from '../services/staff.service';
import { createStaffSchema } from "../schemas/staff.schema";
import { ValidationError } from "../utils/errors";



export async function createStaff (req: Request, res: Response, next: NextFunction): Promise<void> {
    try{
        const validation = createStaffSchema.safeParse(req.body);

        if (!validation.success) {
            const errors: Record<string, string[]> = {};
            validation.error.issues.forEach((err) => {
                const path = err.path.join('.');
                if (!errors[path]) errors[path]= [];
                    errors[path].push(err.message);
            });

            throw new ValidationError('Validation failed', errors);
        }



        const staff = await staffService.createStaff(validation.data);


        res.status(201).json({
            success: true,
            data: staff,

        });
    }catch(error) {
        next(error);
    }
}


export async function getStaffList(
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const staff = await staffService.getAllStaff();
        res.status(200).json({
            success: true,
            data: staff
        });
    }catch(error) {
        next(error);
    }
}


export async function toggleStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { isActive } = req.body;
    const updated = await staffService.toggleStaffStatus(id, isActive);
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}