import { Router } from "express";
import * as staffController from '../controllers/staff.controller';
import { authenticate } from "../middleware/auth";
import { requireOwner } from "../middleware/admin";



const router =  Router();

router.post('/', authenticate, requireOwner, staffController.createStaff);
router.get('/', authenticate, requireOwner, staffController.getStaffList);
router.patch('/:id/status', authenticate, requireOwner, staffController.toggleStatus);



export default router;