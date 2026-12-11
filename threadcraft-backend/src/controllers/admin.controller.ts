import { Response, NextFunction, response } from "express";
import * as adminService from '../services/admin.service';
import { authenticate, AuthRequest } from "../middleware/auth";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { REFUSED } from "dns";
import { prisma } from "../config/database";




export async function getDashboard(
    _req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const stats = await adminService.getDashboardStats();
        
        // Calculate last 7 days of sales
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const recentOrders = await prisma.order.findMany({
            where: {
                createdAt: { gte: sevenDaysAgo },
                status: { in: ['PAID', 'SHIPPED', 'DELIVERED'] }
            },
            select: { createdAt: true, total: true }
        });

        // Group by day
        const salesByDay = Array.from({ length: 7 }).map((_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (6 - i)); // Get the last 7 days including today
            const dateStr = d.toISOString().split('T')[0];
            
            const dayTotal = recentOrders
                .filter(o => o.createdAt.toISOString().split('T')[0] === dateStr)
                .reduce((sum, o) => sum + Number(o.total), 0);

            return {
                name: d.toLocaleDateString('en-US', { weekday: 'short' }),
                revenue: dayTotal
            };
        });

        res.status(200).json({ 
            success: true, 
            data: { ...stats, salesByDay } 
        });
    } catch (error) {
        next(error);
    }
}


export async function getAllOrders(
    _req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const orders = await adminService.getAllOrders();
        res.status(200).json({
            success: true,
            data: { orders }
        });
    }catch (error) {
        next(error);
    }
}



export async function updateOrderStatus(
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const { id } = req.params;
        const { status, paymentStatus, note} = req.body;

         


        if (!status || !paymentStatus ) {
            throw new Error ('Status and paymentStatus are required');
        }


        const result = await adminService.updateOrderStatus(
            id,
            status as OrderStatus,
            paymentStatus as PaymentStatus,
            note
        );


        res.status(200).json({
            success: true, 
            data: result 
        });
    } catch (error) {
        next(error);
    }
}