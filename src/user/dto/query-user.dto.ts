import { z } from 'zod';

// 路径参数是字符串，用 coerce 转成数字，校验失败由全局管道返回 400
export const userIdSchema = z.coerce.number().int().positive();

// 查询参数同样是字符串，coerce 转数字；default 让前端不传时也能用默认分页
export const queryUserSchema = z.object({
  // 页码：整数、最小 1，默认第 1 页
  page: z.coerce.number().int().min(1).default(1),
  // 每页条数：整数、1~100，默认 10，上限防止一次拉取过多数据
  size: z.coerce.number().int().min(1).max(100).default(10),
});

// 从 schema 推断出 TS 类型，保证「校验规则」和「类型」始终一致
export type QueryUserDto = z.infer<typeof queryUserSchema>;
