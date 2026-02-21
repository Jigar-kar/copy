import { Router } from 'express';
import { addToCart, getCart, removeFromCart } from '../controllers/cartController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.use(protect);
router.get('/', getCart);
router.post('/', addToCart);
router.delete('/:itemId', removeFromCart);

export default router;
