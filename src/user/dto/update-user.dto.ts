import { z } from 'zod';
// 复用新增的 schema，避免字段规则写两遍出现不一致
import { createUserSchema } from './create-user.dto.js';

// .partial() 把所有字段变成可选，从而实现「只传要改的字段」的部分更新
export const updateUserSchema = createUserSchema.partial();

// 由 schema 推断出的类型，供控制器方法签名使用
export type UpdateUserDto = z.infer<typeof updateUserSchema>;
