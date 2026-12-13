import { Router } from 'express';
import auth from '../middlewares/auth';
import { registerValidator, loginValidator } from '../middlewares/validators';
import {
  login, register, refreshAccessToken, logout,
  getCurrentUser,
} from '../controllers/auth';

const router = Router();

router.get('/token', auth, refreshAccessToken);
router.get('/user', auth, getCurrentUser);
router.get('/logout', auth, logout);

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);

export default router;
