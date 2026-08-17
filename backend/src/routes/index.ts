/**
 * GreenScan AI – API Route Aggregator
 */
import { Router } from 'express';
import authRoutes from './authRoutes';
import fieldRoutes from './fieldRoutes';
import satelliteRoutes from './satelliteRoutes';
import soilRoutes from './soilRoutes';
import weatherRoutes from './weatherRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/fields', fieldRoutes);
router.use('/satellite', satelliteRoutes);
router.use('/soil', soilRoutes);
router.use('/weather', weatherRoutes);

export default router;
