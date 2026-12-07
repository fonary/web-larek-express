import { Router } from 'express';

const router = Router();

router.get('/token');
router.get('/user');
router.get('/logout');

router.post('/register');
router.post('/login');

export default router;
// POST /auth/login — аутентификация пользователя
// POST /auth/register — регистрация пользователя
// GET /auth/token — выпуск новой пары access- и refresh-токенов,
// получает httpOnly-куку c именем refreshToken
// GET /auth/logout — выход пользователя
// GET /auth/user — получение информации о текущем пользователе
