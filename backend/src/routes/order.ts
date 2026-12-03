import { Router } from 'express';
import { createOrderValidator } from '../middlewares/validators';

import createOrder from '../controllers/order';

const router = Router();
router.post('/', createOrderValidator, createOrder);

export default router;
