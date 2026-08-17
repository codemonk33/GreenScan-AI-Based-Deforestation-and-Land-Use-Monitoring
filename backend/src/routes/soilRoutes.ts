/**
 * GreenScan AI – Soil Routes
 */
import { Router } from 'express';
import { SoilController } from '../controllers/soilController';

const router = Router();

router.get('/analysis/:fieldId', SoilController.getSoilAnalysis);
router.get('/recommendations/:fieldId', SoilController.getRecommendations);

export default router;
