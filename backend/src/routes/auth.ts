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
// POST /auth/login — аутентификация пользователя
// POST /auth/register — регистрация пользователя
// GET /auth/token — выпуск новой пары access- и refresh-токенов,
// получает httpOnly-куку c именем refreshToken
// GET /auth/logout — выход пользователя
// GET /auth/user — получение информации о текущем пользователе
