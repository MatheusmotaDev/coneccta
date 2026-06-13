import { z } from 'zod';

export const UserSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().email('E-mail inválido'),
  papel: z.enum(['aluno', 'orientador', 'professor', 'admin']).optional(),
});

export const UpdateUserSchema = UserSchema.partial();
