import { Module } from '@nestjs/common';
// TypeOrmModule 用来把实体对应的 Repository 注册进当前模块
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';

// @Module 描述这个业务模块的组成：
// - imports：注册 User 仓储，供 Service 注入
// - controllers：对外暴露 HTTP 接口
// - providers：模块内的服务，交给 NestJS 容器管理
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
