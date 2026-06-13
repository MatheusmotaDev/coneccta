import { Router } from 'express';
import { getStages, getStageById, createStage, updateStage, deleteStage, getStageTasks } from './stage.controller';

const router = Router();

router.get('/', getStages);
router.get('/:id', getStageById);
router.post('/', createStage);
router.put('/:id', updateStage);
router.delete('/:id', deleteStage);

// Relational endpoint
router.get('/:id/tasks', getStageTasks);

export default router;
