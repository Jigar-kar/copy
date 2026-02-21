import { Router } from 'express';
import { adminOnly, protect } from '../middleware/auth.js';
import { adminListOrders, checkout, listMyOrders } from '../controllers/orderController.js';

const router = Router();

router.use(protect);
router.post('/checkout', checkout);
router.get('/mine', listMyOrders);
router.get('/admin/all', adminOnly, adminListOrders);

export default router;
