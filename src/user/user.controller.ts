// 从 @nestjs/common 导入控制器与参数装饰器：
// Controller 声明控制器类，其余装饰器用来声明「参数从请求的哪一部分取」
import {
  Body, // 取请求体（POST 提交的 JSON 数据）
  Controller, // 声明这个类是一个控制器，内部方法负责响应 HTTP 请求
  Delete, // 声明该方法响应 DELETE 请求（删除）
  Get, // 声明该方法响应 GET 请求（查询）
  Param, // 取路径参数，如 /user/:id 里的 id
  Patch, // 声明该方法响应 PATCH 请求（部分更新）
  Post, // 声明该方法响应 POST 请求（新增 / 更新）
  Query, // 取查询字符串参数，如 /user?page=1&size=10
} from '@nestjs/common';
// 引入 DTO：schema 用于运行时校验，type 用于编译期类型约束
import { createUserSchema, type CreateUserDto } from './dto/create-user.dto.js';
import {
  queryUserSchema,
  userIdSchema,
  type QueryUserDto,
} from './dto/query-user.dto.js';
import { updateUserSchema, type UpdateUserDto } from './dto/update-user.dto.js';
// Service 才是真正处理业务和数据的地方，控制器只做转发
import { UserService } from './user.service.js';

// @Controller('user') 声明路由前缀，叠加 main.ts 里的全局前缀后，
// 本控制器的接口路径都是 /nest/user
@Controller('user')
export class UserController {
  // 构造函数注入 UserService，实例由 NestJS 的依赖注入容器自动传入
  constructor(private readonly userService: UserService) {}

  // POST /nest/user —— 新增用户
  // @Body({ schema }) 表示把请求体交给全局 StandardSchemaValidationPipe，
  // 用 createUserSchema 校验，不通过会自动返回 400，方法体里不用再判断
  @Post()
  create(@Body({ schema: createUserSchema }) createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  // GET /nest/user?page=1&size=10 —— 分页查询用户列表
  // 查询参数是字符串，schema 里用 z.coerce 转成数字并补默认值
  @Get()
  findAll(@Query({ schema: queryUserSchema }) query: QueryUserDto) {
    return this.userService.findAll(query);
  }

  // GET /nest/user/:id —— 查询单个用户
  // @Param('id', { schema }) 只校验 id 这一个路径参数，同样由全局管道执行
  @Get(':id')
  findOne(@Param('id', { schema: userIdSchema }) id: number) {
    return this.userService.findOne(id);
  }

  // POST /nest/user/:id —— 更新用户（项目约定更新用 POST）
  // 同时取路径参数 id 与请求体，两者各自用自己的 schema 校验
  @Post(':id')
  update(
    @Param('id', { schema: userIdSchema }) id: number,
    @Body({ schema: updateUserSchema }) updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  // DELETE /nest/user/:id —— 删除用户
  @Delete(':id')
  remove(@Param('id', { schema: userIdSchema }) id: number) {
    return this.userService.remove(id);
  }
}
