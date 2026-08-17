/**
 * GreenScan AI – Auth Routes
 */
import { Router } from 'express';
import { AuthController } from '../controllers/authController';

const router = Router();

router.post('/login', AuthController.login);
router.post('/signup', AuthController.signup);
router.get('/profile', AuthController.getProfile);

export default router;
