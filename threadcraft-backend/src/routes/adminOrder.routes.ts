import { Router } from 'express';
import * as adminOrderController from '../controllers/adminOrder.controller';
import { authenticate } from '../middleware/auth';


const router = Router();

router.get('/', authenticate, adminOrderController.getAllOrders);
router.patch('/:id/status', authenticate, adminOrderController.updateOrderStatus);

export default router;