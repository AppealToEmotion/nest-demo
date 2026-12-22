// 从 @nestjs/common 导入拦截器相关的核心装饰器与接口
import {
  Injectable,      // 让这个类可以被 NestJS 的依赖注入容器管理
  NestInterceptor, // 拦截器接口，自定义拦截器必须 implements 它
  ExecutionContext, // 执行上下文（包含请求/响应、当前上下文类型等信息）
  CallHandler,    // 处理器对象，用来调用被拦截的 controller 方法
} from '@nestjs/common';
// Observable 是 RxJS 里的可观察流类型，拦截器的返回值就是一个 Observable
import { Observable } from 'rxjs';
// map 是 RxJS 操作符，用来对流中的数据做转换（和数组的 map 类似）
import { map } from 'rxjs/operators';

// @Injectable() 装饰器：声明这是一个可注入的类，NestJS 会自动实例化并管理它
@Injectable()
// 泛型 T 代表「controller 返回的原始数据类型」
// implements NestInterceptor<T, ...>：声明这是一个拦截器，输入数据类型为 T
export class TransformInterceptor<T>
  implements NestInterceptor<T, { code: number; data: T }>
{
  /**
   * intercept 是 NestInterceptor 接口要求实现的方法，每个请求都会经过它
   * @param _context 执行上下文对象，可以拿到 request/response 等信息
   *                 下划线开头表示这个参数暂时不用（避免 TS 报未使用警告）
   * @param next     CallHandler，代表被拦截的下一步（也就是 controller 方法本身）
   */
  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    // next.handle() 调用 controller 方法，返回一个 Observable 流
    // .pipe(map(...)) 对流里 controller 返回的数据进行转换后再传给前端
    return next.handle().pipe(
      // map 的回调参数 data 就是 controller 方法 return 的原始数据
      map((data) => ({
        code: 0, // 固定业务状态码，0 表示成功（和前端拦截器的 successCode 对应）
        data,    // 把原始数据放进 data 字段里返回
      })),
    );
  }
}
