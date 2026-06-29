import { CallHandler, ExecutionContext, Injectable, NestInterceptor, StreamableFile } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ApiResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse();
    if (response.headersSent || response.sent) {
      return next.handle();
    }

    return next.handle().pipe(
      map((payload) => {
        if (payload instanceof StreamableFile) {
          return payload;
        }
        if (payload?.isSuccess !== undefined) {
          return {
            success: payload.isSuccess,
            ...payload
          };
        }
        if (payload?.success !== undefined) {
          return {
            isSuccess: payload.success,
            ...payload
          };
        }
        return {
          isSuccess: true,
          success: true,
          message: payload?.message ?? 'Success',
          data: payload?.data ?? payload ?? null,
          errors: null
        };
      })
    );
  }
}
