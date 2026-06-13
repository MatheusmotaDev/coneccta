import { z } from 'zod';

export const StageSchema = z.object({
  projeto_id: z.string().uuid('ID do projeto inválido'),
  nome: z.string().min(1, 'Nome é obrigatório'),
  descricao: z.string().optional(),
  ordem: z.number().int().optional(),
  status: z.enum(['pendente', 'em_andamento', 'concluida']).optional(),
  data_inicio: z.string().optional(),
  data_fim: z.string().optional()
});

export const UpdateStageSchema = StageSchema.partial();
