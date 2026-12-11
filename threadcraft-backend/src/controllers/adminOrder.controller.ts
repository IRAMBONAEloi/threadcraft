import { Request, Response, NextFunction } from "express";
import { prisma } from '../config/database';


export async function getAllOrders( _req: Request, res: Response, next: NextFunction ): Promise<void> {
     try{
        const orders = await prisma.order.findMany({
            orderBy: { createdAt: 'desc' },
            include: { 
                user: { select: { firstName: true, lastName: true, email: true } },
                items: { include: { design: { select: { name:true } } } },
            },
        });

        res.status(200).json({
            success: true,
            data:  orders
        });
     } catch (error) {
        next(error);
     }
}



export async function updateOrderStatus( req: Request, res: Response, next: NextFunction ): Promise<void> {
    try {
        const { id } = req.params;
        const { status, paymentStatus, note } = req.body;

        const validStatuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

        if (!validStatuses.includes(status)){
            res.status(400).json({ success: false, error: { message: ' Invalid status'} });
            return;
        }

        const updateOrder =  await prisma.order.update({
            where: { id },
            data: { status },
        });

        res.status(200).json({ success: true, data: updateOrder});
    } catch (error) {
        next(error);
    }
}