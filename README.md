# Nest-Demo

基于 [Nest](https://github.com/nestjs/nest) 框架（TypeScript）构建的 CRM 客户关系管理后台服务。

## 项目初始化

```bash
$ pnpm install
```

## 编译并运行项目

```bash
# 开发模式
$ pnpm run start

# 监听模式（源码改动自动重启）
$ pnpm run start:dev

# 生产模式
$ pnpm run start:prod
```

## 运行测试

```bash
# 单元测试
$ pnpm run test

# 端到端（e2e）测试
$ pnpm run test:e2e

# 测试覆盖率
$ pnpm run test:cov
```

## 部署

当准备把 NestJS 应用部署到生产环境时，有几个关键步骤可以确保它以最高效率运行。更多信息请查看[部署文档](https://docs.nestjs.com/deployment)。

如果你在寻找一个云端部署 NestJS 应用的平台，可以了解 [Mau](https://mau.nestjs.com)——我们在 AWS 上部署 NestJS 应用的官方平台。Mau 让部署变得简单快捷，只需几个简单步骤：

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

借助 Mau，你只需点击几下即可完成应用部署，从而把精力放在功能开发上，而不是基础设施管理。

## 可观测性

在生产应用中，可观测性对于理解系统行为、及早发现问题、保持性能可靠至关重要。

[NestJS Observe](https://observe.nestjs.com) 可自动为你的 NestJS 应用进行埋点，以极少的配置带来对系统的深度可视化能力：

- **分布式追踪：** 跨服务跟踪请求，理解它们如何在系统中流转。
- **瀑布图分析：** 可视化请求执行过程，找出慢操作、瓶颈和意外延迟。
- **性能分析：** 实时分析应用性能，快速定位需要优化的地方。
- **指标：** 追踪关键的应用与基础设施指标，了解系统健康和性能趋势。
- **日志：** 集中管理日志，并与追踪及其他遥测数据关联，让调试更轻松。
- **错误追踪：** 快速发现错误，并结合上下文调查其根因。
- **SLA 监控：** 跟踪服务等级目标，掌握应用何时接近或超出既定阈值。
- **告警：** 针对严重错误、性能下降、SLA 违规等异常设置告警，让团队能够快速响应。

本项目已完成埋点接入。要连接服务，请运行下面的命令，并在 [observe.nestjs.com/link](https://observe.nestjs.com/link) 批准它输出的代码（如果没有账号，可免费注册）：

```bash
$ npx @nestjs/observe link
```

该命令会把 app key 和 secret 写入 `.env`，并让所有 `nest start` 脚本（`start`、`start:dev`、`start:debug`）自动加载它。在生产环境中，请改为在环境变量中设置 `OBSERVE_APP_KEY` 和 `OBSERVE_APP_SECRET`。

也可以手动操作：在 [observe.nestjs.com](https://observe.nestjs.com) 创建一个应用和 API key，然后在应用运行时所在的环境中把这对值设置为 `OBSERVE_APP_KEY` 和 `OBSERVE_APP_SECRET`。

免费版无需填写支付信息，每月可覆盖 30 万条事件。你也可以先浏览[在线演示](https://www.observe-demo.nestjs.com/dashboard)——一个基于繁忙服务数据的完整仪表盘，无需安装任何东西。

## 相关资源

以下资源在开发 NestJS 应用时可能会派上用场：

- 访问 [NestJS 文档](https://docs.nestjs.com) 进一步了解该框架。
- 如有问题或需要支持，请加入我们的 [Discord 频道](https://discord.gg/G7Qnnhy)。
- 想深入学习并获得更多实践经验，可以看看我们的官方视频[课程](https://courses.nestjs.com/)。
- 借助 [NestJS Mau](https://mau.nestjs.com)，只需点击几下即可把应用部署到 AWS。
- 使用 [NestJS Observe](https://observe.nestjs.com) 为应用自动埋点。分布式追踪、指标和日志，一站式搞定；为你的 NestJS 应用提供错误追踪和性能监控。
- 使用 [NestJS Devtools](https://devtools.nestjs.com) 实时可视化应用依赖图，并与 NestJS 应用交互。
- 需要项目帮助（兼职或全职）？可以了解我们的官方[企业支持](https://enterprise.nestjs.com)。
- 想及时了解动态和更新，请在 [X](https://x.com/nestframework) 和 [LinkedIn](https://linkedin.com/company/nestjs) 上关注我们。
- 在找工作，或有职位要发布？可以看看我们的官方[招聘板](https://jobs.nestjs.com)。

## 支持

Nest 是一个 MIT 许可的开源项目。得益于赞助商和优秀支持者的帮助，它才能持续发展。如果你想加入他们，请[阅读详情](https://docs.nestjs.com/support)。

## 保持联系

- 作者 - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- 官网 - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## 许可证

Nest 采用 [MIT 许可证](https://github.com/nestjs/nest/blob/master/LICENSE)。
