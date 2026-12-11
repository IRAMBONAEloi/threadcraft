import { Router } from "express";
import * as adminProductController from "../controllers/adminProduct.controller";
import { authenticate } from "../middleware/auth";


const router = Router();

router.get('/', authenticate, adminProductController.getAllDesigns);
router.get('/categories', authenticate, adminProductController.getAllCategories);
router.post('/', authenticate, adminProductController.createDesign);
router.patch('/:id', authenticate, adminProductController.updateDesign);


export default router;