import { Router } from 'express';
import { getDeliverables, getDeliverableById, createDeliverable, updateDeliverable, deleteDeliverable } from './deliverable.controller';

const router = Router();

router.get('/', getDeliverables);
router.get('/:id', getDeliverableById);
router.post('/', createDeliverable);
router.put('/:id', updateDeliverable);
router.delete('/:id', deleteDeliverable);

export default router;
