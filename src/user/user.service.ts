import { Injectable } from '@nestjs/common';
// InjectRepository 用来声明「要注入哪个实体的 Repository」
import { InjectRepository } from '@nestjs/typeorm';
// Repository 是 TypeORM 的仓储类，封装了增删改查方法
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { QueryUserDto } from './dto/query-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

// @Injectable() 让这个类可以被注入到控制器等其他地方
@Injectable()
export class UserService {
  // 通过 @InjectRepository(User) 拿到 User 实体的仓储实例，
  // 本项目约定只有 Service 层才能直接操作 Repository
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // 新增用户
  // save 的返回值是内存里的实体，仍带着明文 password，这里手动剔除
  async create(createUserDto: CreateUserDto) {
    // create 只负责把普通对象转成实体（不落库），save 才真正写库
    const user = await this.userRepository.save(
      this.userRepository.create(createUserDto),
    );
    // 解构出 password 并丢弃（重命名为 _password 避免未使用告警），其余字段返回
    const { password: _password, ...rest } = user;
    return rest;
  }

  // 分页查询用户列表
  async findAll({ page, size }: QueryUserDto) {
    // findAndCount 一次查询同时拿到当前页数据和总条数
    const [list, total] = await this.userRepository.findAndCount({
      // 跳过前 (page - 1) 页的数据，实现分页
      skip: (page - 1) * size,
      take: size,
      // 按 id 升序，保证分页结果稳定
      order: { id: 'ASC' },
    });
    return { list, total, page, size };
  }

  // 按 id 查单个用户，查不到时返回 null
  findOne(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  // 更新用户
  async update(id: number, updateUserDto: UpdateUserDto) {
    // affected 是实际被修改的行数，为 0 说明该 id 不存在
    const { affected } = await this.userRepository.update(id, updateUserDto);
    // 命中才回查最新数据；未命中直接返回 null，避免多余查询
    return affected ? this.findOne(id) : null;
  }

  // 删除用户
  async remove(id: number) {
    const { affected } = await this.userRepository.delete(id);
    // 删除成功返回被删的 id，id 不存在则返回 null
    return affected ? { id } : null;
  }
}
