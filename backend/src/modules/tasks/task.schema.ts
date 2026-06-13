import { z } from 'zod';

export const TaskSchema = z.object({
  etapa_id: z.string().uuid('ID da etapa inválido'),
  titulo: z.string().min(1, 'Título é obrigatório'),
  descricao: z.string().optional(),
  responsavel_id: z.string().uuid('ID do responsável inválido').optional().nullable(),
  status: z.enum(['pendente', 'em_andamento', 'concluida']).optional(),
  prioridade: z.enum(['baixa', 'media', 'alta', 'urgente']).optional(),
  prazo: z.string().optional()
});

export const UpdateTaskSchema = TaskSchema.partial();
