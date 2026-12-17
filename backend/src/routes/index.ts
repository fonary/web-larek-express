import { Router } from 'express';
import productRoutes from './products';
import orderRoutes from './order';
import authRouter from './auth';

const router = Router();

router.use('/auth', authRouter);
router.use('/product', productRoutes);
router.use('/order', orderRoutes);
router.use('/upload');

export default router;
