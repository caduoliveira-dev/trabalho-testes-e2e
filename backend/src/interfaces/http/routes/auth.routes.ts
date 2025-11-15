import { Router } from 'express';
import { makeAuthController } from '../../../container/auth.factory';
import { validateRequest } from '../middlewares/validate-request';
import { loginSchema, registerSchema } from '../validators/auth.validators';

const router = Router();
const authController = makeAuthController();

router.post('/register', validateRequest(registerSchema), authController.register.bind(authController));
router.post('/login', validateRequest(loginSchema), authController.login.bind(authController));

export const authRoutes = router;

