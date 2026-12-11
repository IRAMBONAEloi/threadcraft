import { Router } from "express";
import * as stockController from "../controllers/stock.controller";
import { authenticate } from "../middleware/auth";

const router = Router();

router.get('/', authenticate, stockController.getAllStock);
router.patch('/:variantId', authenticate, stockController.updateVariantStock);


export default router;