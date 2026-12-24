# AGENTS.md

# Nest-Demo :CRM客户关系管理的后台服务

NestJS 项目  NestJS + Node.js + TypeScript + PostgreSQL + TypeORM+ Zod 4 +oxlint + @nestjs/cli 12 + @nestjs/mau

## 常用命令

命令统一用 `pnpm run <脚本名>` 执行（也可直接 `pnpm <脚本名>`）。

| 命令                 | 作用                                                        |
| ------------------ | --------------------------------------------------------- |
| `pnpm build`       | 用 Nest CLI 把 `src` 编译到 `dist`（TypeScript → JS），生产运行前必须先执行 |
| `pnpm deploy`      | 通过 `@nestjs/mau` 把应用部署到 AWS（官方云平台）                        |
| `pnpm format`      | 用 Prettier 格式化 `src`、`test` 下所有 `.ts` 文件（会直接改写文件）         |
| `pnpm start`       | 以开发模式编译并启动应用（单次，不监听文件变化）                                  |
| `pnpm start:dev`   | 开发常用：监听源码变化，改完自动重新编译重启                                    |
| `pnpm start:debug` | 在 watch 模式基础上开启 Node 调试器（默认 9229 端口），配合 VS Code 断点调试      |
| `pnpm start:prod`  | 直接运行编译产物，用于生产环境（需先 `pnpm build`）                          |
| `pnpm lint`        | 用 oxlint 做类型感知的静态检查（如 `no-floating-promises`），只检查不改文件     |
| `pnpm test`        | 跑所有单元测试（`*.spec.ts`）一次后退出                                 |
| `pnpm test:watch`  | 以 watch 模式跑单测，文件改动后自动重跑，开发时用                              |
| `pnpm test:cov`    | 跑单测并生成覆盖率报告（基于 `@vitest/coverage-v8`）                     |
| `pnpm test:debug`  | 调试单测：启动即断点暂停、禁用文件并行，配合调试器逐行排查                             |
| `pnpm test:e2e`    | 用 e2e 配置跑端到端测试（`*.e2e-spec.ts`，配合 supertest 发起真实 HTTP 请求） |

## 项目结构

| 文件夹                  | 作用                                             |
| -------------------- | ---------------------------------------------- |
| `src/`               | 后端全部源码，按业务模块拆分                                 |
| `src/common/`        | 公共能力：全局拦截器、过滤器、管道、工具等                          |
| `src/<模块>/`          | 业务模块，每个业务一个文件夹（如 `user/`、`customer/`、`order/`） |
| `src/<模块>/entities/` | 数据库实体（TypeORM Entity），一张表一个文件                  |
| `src/<模块>/dto/`      | 入参定义与校验（Zod schema），按新增/更新/查询拆分                |
| `test/`              | 端到端测试（e2e），模拟真实 HTTP 请求                        |
| `scripts/`           | 一次性运维/开发脚本，如建库、初始化数据                           |
| `dist/`              | 编译产物，`nest build` 自动生成，不手改                     |
| `node_modules/`      | 依赖安装目录                                         |

## 重要约定

- **ESM**：`"type": "module"`，相对导入必须带 `.js` 后缀。
- 环境变量在 .env，不要提交
- **路由**：全局前缀 `nest`；更新用 `POST /:id`，删除用 `DELETE /:id`。
- **响应**：Controller 直接返回数据，由 `TransformInterceptor` 统一包成 `{ code: 0, data }`。
- **校验**：只用 Zod（schema + `z.infer`），通过 `@Body({ schema })`、`@Param('id', { schema })` 声明；更新用 `.partial()`，query/path 用 `z.coerce`。
- **数据层**：只有 Service 操作 Repository；实体放 `entities/`，敏感字段 `select: false`；开发期靠 `synchronize` 建表，生产需 migration。
- **模块**：一个业务一个 `src/<模块>/`（module/controller/service/entities/dto），新模块在 `app.module.ts` 注册。
- **配置**：统一用 `@nestjs/config` 读 `.env`，不硬编码。
- **测试**：用 Vitest（mock 用 `vi.fn()`），单测 `*.spec.ts` 与代码同目录，e2e 放 `test/`。
- **规范**：oxlint `no-floating-promises` 为 error；Prettier 单引号、尾逗号 all；提交用 Conventional Commits。

## 测试

- 跑测试用 `pnpm test <文件路径>`，只跑改动相关的文件
- 全量测试很慢（4 分钟+），避免全量测试，只在我明确要求时才跑
