import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { QueryUserDto } from './dto/query-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // save 的返回值是内存里的实体，仍带着明文 password，这里手动剔除
  async create(createUserDto: CreateUserDto) {
    const user = await this.userRepository.save(
      this.userRepository.create(createUserDto),
    );
    const { password: _password, ...rest } = user;
    return rest;
  }

  async findAll({ page, size }: QueryUserDto) {
    const [list, total] = await this.userRepository.findAndCount({
      skip: (page - 1) * size,
      take: size,
      order: { id: 'ASC' },
    });
    return { list, total, page, size };
  }

  findOne(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const { affected } = await this.userRepository.update(id, updateUserDto);
    return affected ? this.findOne(id) : null;
  }

  async remove(id: number) {
    const { affected } = await this.userRepository.delete(id);
    return affected ? { id } : null;
  }
}
