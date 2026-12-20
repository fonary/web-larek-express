import { Router } from 'express';
import productRoutes from './products';
import orderRoutes from './order';
import authRouter from './auth';
import uploadRoute from './upload';

const router = Router();

router.use('/auth', authRouter);
router.use('/product', productRoutes);
router.use('/order', orderRoutes);
router.use('/upload', uploadRoute);

export default router;
