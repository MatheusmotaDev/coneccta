import { z } from 'zod';

export const ProjectSchema = z.object({
  nome: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres'),
  descricao: z.string().optional(),
  data_inicio: z.string().optional(),
  data_fim: z.string().optional(),
  status: z.enum(['planejamento', 'em_andamento', 'concluido', 'cancelado']).optional(),
  workspace_id: z.string().uuid('Workspace ID inválido').optional()
});

export const UpdateProjectSchema = ProjectSchema.partial().omit({ workspace_id: true });
