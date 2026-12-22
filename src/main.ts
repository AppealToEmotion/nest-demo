import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { TransformInterceptor } from './common/transform.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  // 为所有请求统一添加全局路由前缀
  app.setGlobalPrefix('nest');
  // 统一包装响应格式为 { code: 0, data: ... }
  app.useGlobalInterceptors(new TransformInterceptor());
  // 校验参数上通过 { schema } 声明的 Zod schema
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
  console.log(`服务已启动: http://localhost:${process.env.PORT ?? 3332}`);
}
await bootstrap();
