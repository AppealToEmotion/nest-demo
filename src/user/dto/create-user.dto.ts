import { z } from 'zod';

export const createUserSchema = z.object({
  username: z.string().min(2).max(50),
  email: z.email().max(100),
  password: z.string().min(6).max(100),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
