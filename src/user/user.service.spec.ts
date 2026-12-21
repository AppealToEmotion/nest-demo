import { getRepositoryToken } from '@nestjs/typeorm';
import { Test } from '@nestjs/testing';
import { User } from './entities/user.entity.js';
import { UserService } from './user.service.js';

describe('UserService', () => {
  let service: UserService;

  const repository = {
    create: vi.fn(),
    save: vi.fn(),
    findAndCount: vi.fn(),
    findOneBy: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };

  const existing = {
    id: 1,
    username: 'tom',
    email: 'tom@example.com',
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        UserService,
        { provide: getRepositoryToken(User), useValue: repository },
      ],
    }).compile();
    service = moduleRef.get(UserService);
  });

  describe('create', () => {
    it('保存后返回的用户不含 password', async () => {
      const dto = { username: 'tom', email: 'tom@example.com', password: 'secret1' };
      repository.create.mockReturnValue(dto);
      repository.save.mockResolvedValue({ id: 1, ...dto });

      const result = await service.create(dto);

      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(result).toEqual(existing);
      expect(result).not.toHaveProperty('password');
    });
  });

  describe('findAll', () => {
    it('按 page/size 计算 skip 与 take 并返回总数', async () => {
      repository.findAndCount.mockResolvedValue([[existing], 1]);

      const result = await service.findAll({ page: 3, size: 5 });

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
      repository.update.mockResolvedValue({ affected: 1 });
      repository.findOneBy.mockResolvedValue(existing);

      await expect(service.update(1, { username: 'tom' })).resolves.toEqual(existing);
      expect(repository.update).toHaveBeenCalledWith(1, { username: 'tom' });
    });

    it('id 不存在时返回 null 且不再查询', async () => {
      repository.update.mockResolvedValue({ affected: 0 });

      await expect(service.update(99, { username: 'tom' })).resolves.toBeNull();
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
