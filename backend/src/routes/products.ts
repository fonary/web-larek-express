import { Router } from 'express';
import { getProduct, createNewProduct, updateProduct } from '../controllers/products';
import { createProductValidator, productIdValidator } from '../middlewares/validators';
import auth from '../middlewares/auth';

const router = Router();

router.get('/', getProduct);
router.post('/', auth, createProductValidator, createNewProduct);
router.patch('/:id', auth, productIdValidator, updateProduct);
router.delete('/:id', auth, productIdValidator);

export default router;
