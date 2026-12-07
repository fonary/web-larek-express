import { Router } from 'express';
import { authHeaderValidator, registerValidator, loginValidator } from '../middlewares/validators';

const router = Router();

router.get('/token', authHeaderValidator);
router.get('/user', authHeaderValidator);
router.get('/logout', authHeaderValidator);

router.post('/register', registerValidator);
router.post('/login', loginValidator);

export default router;
// POST /auth/login — аутентификация пользователя
// POST /auth/register — регистрация пользователя
// GET /auth/token — выпуск новой пары access- и refresh-токенов,
// получает httpOnly-куку c именем refreshToken
// GET /auth/logout — выход пользователя
// GET /auth/user — получение информации о текущем пользователе
