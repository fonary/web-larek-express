import { Router } from 'express';
import auth from '../middlewares/auth';
import { registerValidator, loginValidator } from '../middlewares/validators';

const router = Router();

router.get('/token', auth);
router.get('/user', auth);
router.get('/logout', auth);

router.post('/register', registerValidator);
router.post('/login', loginValidator);

export default router;
// POST /auth/login — аутентификация пользователя
// POST /auth/register — регистрация пользователя
// GET /auth/token — выпуск новой пары access- и refresh-токенов,
// получает httpOnly-куку c именем refreshToken
// GET /auth/logout — выход пользователя
// GET /auth/user — получение информации о текущем пользователе
