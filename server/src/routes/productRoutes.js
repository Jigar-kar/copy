import { Router } from 'express';
import multer from 'multer';
import { createProduct, deleteProduct, getProductBySlug, listProducts, updateProduct } from '../controllers/productController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', listProducts);
router.get('/:slug', getProductBySlug);
router.post('/', protect, adminOnly, upload.single('model3d'), createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

export default router;
