import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Nome deve ter ao menos 3 caracteres.'),
    email: z.string().email('Informe um e-mail válido.'),
    password: z.string().min(6, 'Senha deve ter ao menos 6 caracteres.'),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Informe um e-mail válido.'),
    password: z.string().min(6, 'Senha deve ter ao menos 6 caracteres.'),
  }),
});

export type RegisterSchema = typeof registerSchema;
export type LoginSchema = typeof loginSchema;

