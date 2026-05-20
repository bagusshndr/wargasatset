import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ApiResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse();
    if (response.headersSent) {
      return next.handle();
    }

    return next.handle().pipe(
      map((payload) => {
        if (payload?.success !== undefined) {
          return payload;
        }
        return {
          success: true,
          message: payload?.message ?? 'Success',
          data: payload?.data ?? payload ?? null,
          errors: null
        };
      })
    );
  }
}
