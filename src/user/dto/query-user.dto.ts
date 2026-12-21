import { z } from 'zod';

// 路径参数是字符串，用 coerce 转成数字，校验失败由全局管道返回 400
export const userIdSchema = z.coerce.number().int().positive();

export const queryUserSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  size: z.coerce.number().int().min(1).max(100).default(10),
});

export type QueryUserDto = z.infer<typeof queryUserSchema>;
