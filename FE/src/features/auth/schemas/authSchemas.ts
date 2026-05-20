import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(8, 'Password minimal 8 karakter')
});

export const registerSchema = loginSchema.extend({
  fullName: z.string().min(3, 'Nama wajib diisi'),
  phoneNumber: z.string().optional(),
  tenantId: z.string().optional(),
  rtId: z.string().optional()
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
