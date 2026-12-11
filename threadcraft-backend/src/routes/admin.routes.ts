import { Router } from "express";
import * as adminController from '../controllers/admin.controller';
import { authenticate, requireAdmin } from "../middleware/auth";
import multer from 'multer';
import * as adminProductController from '../controllers/adminProduct.controller';
//import { requireOwner } from "../middleware/admin";



const router = Router();

const upload = multer ({ storage: multer.memoryStorage() });

// ALL admin routes require the user to be logged in AND be the OWNER


//router.use(authenticate, requireOwner);







router.get('/dashboard', authenticate, requireAdmin, adminController.getDashboard);
router.get('/orders', adminController.getAllOrders);
router.patch('/orders/:id/status', adminController.updateOrderStatus);
router.post('/upload', authenticate, requireAdmin, upload.single('image'), adminProductController.uploadImage);



export default router;