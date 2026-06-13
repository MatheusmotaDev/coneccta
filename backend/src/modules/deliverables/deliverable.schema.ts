import { z } from 'zod';

export const DeliverableSchema = z.object({
  etapa_id: z.string().uuid().optional().nullable(),
  tarefa_id: z.string().uuid().optional().nullable(),
  nome: z.string().min(1, 'Nome é obrigatório'),
  arquivo_url: z.string().url('URL do arquivo inválida').optional().nullable(),
  data_entrega: z.string().optional().nullable(),
  status: z.enum(['pendente', 'enviado', 'avaliado']).optional(),
  nota_feedback: z.string().optional().nullable()
}).refine(data => data.etapa_id || data.tarefa_id, {
  message: 'Deve estar associado a uma etapa ou tarefa',
  path: ['etapa_id', 'tarefa_id']
});

export const UpdateDeliverableSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').optional(),
  arquivo_url: z.string().url('URL do arquivo inválida').optional().nullable(),
  data_entrega: z.string().optional().nullable(),
  status: z.enum(['pendente', 'enviado', 'avaliado']).optional(),
  nota_feedback: z.string().optional().nullable()
});
