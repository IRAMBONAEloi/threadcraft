import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database';


export async function getAllStock(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const design = await prisma.design.findMany({
            include: {
                variants: {
                    orderBy: [{size: 'asc'}, { color: 'asc' }]
                },
                category: { select: { name: true}},
            },
            orderBy: { createdAt: 'desc'},
        });

        res.status(200).json({
            success: true, 
            data: design
        });
    }catch (error){
        next(error);
    }
}


export async function updateVariantStock(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const { variantId } = req.params;
        const { quantity, type, reason } = req.body;

        const variant = await prisma.variant.findUnique({ where: { id: variantId } });

        if(!variant) {
            res.status(404).json({ success: false, error: { message: 'Variant not found'}});
            return;
        }
        if (!quantity || quantity <= 0 || !type) {
            res.status(400).json({ success: false, error: { message: 'Invalid quantity or type' }});
            return;
        }


        let newStock = variant.currentStock;
        if (type === 'RESTOCK') {
            newStock += quantity;
    } else if (type === 'ADJUSTMENT') {
        newStock = quantity;
    }
    if(newStock < 0) {
        res.status(400).json({ success: false, error: { message: 'Stock cannot be negative' }});
        return;
    }



    const result = await prisma.$transaction(async (tx) => {
         const updatedVariant =  await tx.variant.update({
            where: { id: variantId },
            data: { currentStock: newStock },
         });

         if(newStock !== variant.currentStock) {
            await tx.stockMovement.create({
                data: {
                    variantId,
                    type: type === 'RESTOCK' ? 'RESTOCK' : 'ADJUSTMENT',
                    quantity: type === 'RESTOCK' ? quantity : Math.abs(newStock - variant.currentStock),
                    previousStock: variant.currentStock,
                    newStock: newStock,
                    reason: reason || 'Admin updated',
                }
            });
         }
         return updatedVariant;
    });

    res.status(200).json({
        success: true, 
        data: result
    });
}catch (error){
    next(error);
}
}