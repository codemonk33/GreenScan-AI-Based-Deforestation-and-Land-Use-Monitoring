/**
 * GreenScan AI – Field Routes
 */
import { Router } from 'express';
import { FieldController } from '../controllers/fieldController';

const router = Router();

router.get('/', FieldController.getAllFields);
router.get('/:id', FieldController.getFieldById);
router.post('/', FieldController.createField);

export default router;
