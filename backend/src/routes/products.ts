import { Router } from 'express';
import { getProduct, createNewProduct } from '../controllers/products';

const router = Router();

router.get('/product', getProduct);
router.post('/product', createNewProduct);

export default router;
