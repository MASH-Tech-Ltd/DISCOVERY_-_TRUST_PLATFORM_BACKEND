import { Router } from 'express';
import { AuthController } from './auth.controller';
import { validateRequest } from '../../middleware/validateRequest';
import { authMiddleware } from '../../middleware/authMiddleware';
import { authRateLimiter } from '../../middleware/rateLimiter';
import { registerValidationSchema, loginValidationSchema } from './auth.validation';

const router = Router();

router.post('/register', authRateLimiter, validateRequest(registerValidationSchema), AuthController.register);
router.post('/login', authRateLimiter, validateRequest(loginValidationSchema), AuthController.login);
router.post('/logout', AuthController.logout);
router.post('/refresh', AuthController.refreshToken);
router.get('/me', authMiddleware(), AuthController.getMe);

export const AuthRoutes = router;
