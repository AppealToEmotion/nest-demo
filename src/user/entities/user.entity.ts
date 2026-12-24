// 从 TypeORM 引入实体相关的装饰器
import {
  Column, // 声明普通字段（对应表里的一列）
  CreateDateColumn, // 声明创建时间列，插入时自动填充
  Entity, // 声明这是一个实体类，参数是表名
  PrimaryGeneratedColumn, // 声明自增主键列
  UpdateDateColumn, // 声明更新时间列，每次更新自动刷新
} from 'typeorm';

// @Entity('user') 表示这个类映射到数据库的 user 表
// 开发期由 app.module.ts 里的 synchronize 自动建表
@Entity('user')
export class User {
  // 自增主键
  @PrimaryGeneratedColumn()
  id: number;

  // 用户名：最长 50，且全表唯一
  @Column({ length: 50, unique: true })
  username: string;

  // 邮箱：最长 100，且全表唯一
  @Column({ length: 100, unique: true })
  email: string;

  // select: false 表示查询默认不带出该列，响应里因此不会泄露密码
  @Column({ length: 100, select: false })
  password: string;

  // 创建时间：插入时由数据库自动写入
  @CreateDateColumn()
  createdAt: Date;

  // 更新时间：每次 save/update 时自动刷新
  @UpdateDateColumn()
  updatedAt: Date;
}
