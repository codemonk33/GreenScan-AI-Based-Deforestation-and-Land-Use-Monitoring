/**
 * GreenScan AI – Weather & Irrigation Routes
 */
import { Router } from 'express';
import { WeatherController } from '../controllers/weatherController';

const router = Router();

router.get('/advisory/:fieldId', WeatherController.getAdvisory);

export default router;
