/**
 * GreenScan AI – Satellite Routes
 */
import { Router } from 'express';
import { SatelliteController } from '../controllers/satelliteController';

const router = Router();

router.get('/indices', SatelliteController.getFieldIndices);
router.post('/calculate', SatelliteController.calculateCustomIndices);

export default router;
