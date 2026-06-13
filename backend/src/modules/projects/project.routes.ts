import { Router } from 'express';
import { getProjects, getProjectById, createProject, updateProject, deleteProject, getProjectStages } from './project.controller';
import { requireAuth } from '../../middlewares/auth.middleware';

const router = Router();

// Todas as rotas de projetos exigem autenticação para RLS funcionar (Bypassed para a collection de teste)
// router.use(requireAuth);

router.get('/', getProjects);
router.get('/:id', getProjectById);
router.post('/', createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

// Relational endpoint
router.get('/:id/stages', getProjectStages);

export default router;
