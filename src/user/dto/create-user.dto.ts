import { z } from 'zod';

// 新增用户的入参校验规则：控制器通过 @Body({ schema }) 交给全局管道执行
export const createUserSchema = z.object({
  // 用户名：2~50 个字符，实体里该列还有唯一约束
  username: z.string().min(2).max(50),
  // 邮箱：必须是合法邮箱格式，最长 100，实体里同样唯一
  email: z.email().max(100),
  // 密码：6~100 个字符，落库后查询默认不返回（实体上 select: false）
  password: z.string().min(6).max(100),
});

// 由 schema 推断出的类型，供控制器方法签名使用
export type CreateUserDto = z.infer<typeof createUserSchema>;
