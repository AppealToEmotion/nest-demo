import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { User } from './entities/user.entity.js';
import { UserService } from './user.service.js';

// 单元测试只测 Service：Repository 用 mock 替身，不连真实数据库
describe('UserService', () => {
  let service: UserService;

  // Repository 的替身：每个方法都用 vi.fn() 记录调用并可控返回值
  const repository = {
    create: vi.fn(),
    save: vi.fn(),
    findAndCount: vi.fn(),
    findOneBy: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };

  // 测试中复用的「已存在用户」数据
  const existing = {
    id: 1,
    username: 'tom',
    email: 'tom@example.com',
  };

  // 每个用例执行前重置 mock，并重新构建一个注入了假 Repository 的 Service
  beforeEach(async () => {
    vi.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        UserService,
        // 用 getRepositoryToken(User) 拿到 User 仓储的注入令牌，
        // 再把它替换成上面的假对象
        { provide: getRepositoryToken(User), useValue: repository },
      ],
    }).compile();
    service = moduleRef.get(UserService);
  });

  describe('create', () => {
    it('保存后返回的用户不含 password', async () => {
      const dto = {
        username: 'tom',
        email: 'tom@example.com',
        password: 'secret1',
      };
      // 让 save 返回带明文密码的实体，模拟 TypeORM 的真实行为
      repository.create.mockReturnValue(dto);
      repository.save.mockResolvedValue({ id: 1, ...dto });

      const result = await service.create(dto);

      // 先确认入参被原样交给 create，再确认返回结果里没有密码
      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(result).toEqual(existing);
      expect(result).not.toHaveProperty('password');
    });
  });

  describe('findAll', () => {
    it('按 page/size 计算 skip 与 take 并返回总数', async () => {
      // findAndCount 返回 [当前页数据, 总条数]
      repository.findAndCount.mockResolvedValue([[existing], 1]);

      const result = await service.findAll({ page: 3, size: 5 });

      // 第 3 页、每页 5 条 ⇒ 跳过前 10 条
      expect(repository.findAndCount).toHaveBeenCalledWith({
        skip: 10,
        take: 5,
        order: { id: 'ASC' },
      });
      expect(result).toEqual({ list: [existing], total: 1, page: 3, size: 5 });
    });
  });

  describe('findOne', () => {
    it('查不到时返回 null', async () => {
      repository.findOneBy.mockResolvedValue(null);

      await expect(service.findOne(99)).resolves.toBeNull();
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 99 });
    });
  });

  describe('update', () => {
    it('命中时返回更新后的用户', async () => {
      // affected 为 1 表示改到了行，之后才会回查最新数据
      repository.update.mockResolvedValue({ affected: 1 });
      repository.findOneBy.mockResolvedValue(existing);

      await expect(service.update(1, { username: 'tom' })).resolves.toEqual(
        existing,
      );
      expect(repository.update).toHaveBeenCalledWith(1, { username: 'tom' });
    });

    it('id 不存在时返回 null 且不再查询', async () => {
      repository.update.mockResolvedValue({ affected: 0 });

      await expect(service.update(99, { username: 'tom' })).resolves.toBeNull();
      // affected 为 0 时应直接返回，不该再发起回查
      expect(repository.findOneBy).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('删除成功返回被删的 id', async () => {
      repository.delete.mockResolvedValue({ affected: 1 });

      await expect(service.remove(1)).resolves.toEqual({ id: 1 });
    });

    it('id 不存在时返回 null', async () => {
      repository.delete.mockResolvedValue({ affected: 0 });

      await expect(service.remove(99)).resolves.toBeNull();
    });
  });
});
