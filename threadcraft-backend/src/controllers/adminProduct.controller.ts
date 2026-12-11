import { Request, Response, NextFunction } from "express";
import { prisma } from "../config/database";
import cloudinary from "../config/cloudinary";




export async function getAllDesigns(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const designs = await prisma.design.findMany({
            include: { category: true, variants: true },
            orderBy: { createdAt: "desc" },
        });

        res.status(200).json({
            success: true, data: designs 
        });
    }catch (error){
        next(error);
    }
}


export async function getAllCategories(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const categories = await prisma.category.findMany();
                res.status(200).json({
                    success: true, data: categories 
                });
    }catch (error){
        next(error);
    }
}



export async function createDesign(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const { name, description, basePrice, categoryId, colors, sizes, imageUrl } = req.body;

        if(!name || !description || !basePrice || !categoryId || !colors || !sizes){
            res.status(400).json({
                success: false, error: {message: "Missinng required fields"}
            });
            return;
        }

        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, '');


        const variantsData = [];
        for (const color of colors){
            for (const size of sizes){

                const colorCode = color.substring(0, 3).toUpperCase();
                const slugPrefix = slug.substring(0, 4).toUpperCase();

                const randomSuffix = Math.floor(Math.random() * 10000);
                const sku = `${slugPrefix}-${colorCode}-${size}-${randomSuffix}`;

                variantsData.push({
                    size,
                    color,
                    sku,
                    currentStock: 0,
                    minStockThreshold: 5,
                });
            }
        }

        if (variantsData.length === 0){
            res.status
(400).json({
    success: false, error: {message: "Please provide at least one color and size"}
  }); 
  return;       
}

        const design = await prisma.design.create({
            data: {
                name,
                slug,
                description: description || '',
                basePrice,
                images: imageUrl ? [imageUrl] : [],
                categoryId,
                variants: {
                    create: variantsData,
                },
            },
            include: { variants: true },
        });

        res.status(200).json({ success: true, data: design });
    }catch (error){
        next(error);
    }
}


export async function updateDesign(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const { id } = req.params;
        const { name, description, basePrice, categoryId, imageUrl } = req.body;

        const updateDesign = await prisma.design.update({
            where: { id },
            data: {
                name, 
                description,
                basePrice: Number(basePrice),
                categoryId,
                images: imageUrl ? [imageUrl] :[],
            },
        });

        res.status(200).json({
            success: true,
            data: updateDesign
        });

    }catch(error){
        next(error);
    }
}

export async function uploadImage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        if(!req.file) {
            res.status(400).json ({
                success: false, error: { message: 'No image provided' }
            });
            return;
        }


        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const dataURI = `data:${req.file.mimetype};base64,${64}`;

        const result = await cloudinary.uploader.upload(dataURI, {folder: 'gurafaster_products'});


        res.status(200).json({
            success: true,
            data: { url: result.secure_url }
        });
    }catch (error){
        next(error);
    }
}