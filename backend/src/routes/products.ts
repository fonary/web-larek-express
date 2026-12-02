import { Router } from 'express';
import { getProduct, createNewProduct } from '../controllers/products';
import { createProductValidator } from '../middlewares/validators';

const router = Router();

router.get('/', getProduct);
router.post('/', createProductValidator, createNewProduct);

export default router;
