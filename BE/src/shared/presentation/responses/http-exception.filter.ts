import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionResponse = exception instanceof HttpException ? exception.getResponse() : null;
    const message =
      typeof exceptionResponse === 'object' && exceptionResponse !== null && 'message' in exceptionResponse
        ? (exceptionResponse as { message: string | string[] }).message
        : exception instanceof Error
          ? exception.message
          : 'Internal server error';

    const body = {
      isSuccess: false,
      success: false,
      message: Array.isArray(message) ? message[0] : message,
      data: null,
      errors: Array.isArray(message) ? message : exceptionResponse ? [exceptionResponse] : []
    };

    if (typeof response.status === 'function') {
      response.status(status);
    } else if (typeof response.code === 'function') {
      response.code(status);
    }

    return response.send(body);
  }
}
