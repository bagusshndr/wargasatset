export interface ApiExecResponse<T = unknown> {
  isSuccess: boolean;
  message: string;
  data: T | null;
  errors?: unknown[] | null;
  success?: boolean;
}

export interface ServiceResponse<T = unknown> {
  isSuccess: boolean;
  message: string;
  data: T | null;
  errors?: unknown[] | null;
}

export function apiOk<T>(data: T, message = 'OK'): ApiExecResponse<T> {
  return {
    isSuccess: true,
    success: true,
    message,
    data,
    errors: null
  };
}

export function apiFail(message: string, errors: unknown[] = []): ApiExecResponse<null> {
  return {
    isSuccess: false,
    success: false,
    message,
    data: null,
    errors
  };
}

export function serviceOk<T>(data: T, message = 'OK'): ServiceResponse<T> {
  return {
    isSuccess: true,
    message,
    data,
    errors: null
  };
}

export function serviceFail(message: string, errors: unknown[] = []): ServiceResponse<null> {
  return {
    isSuccess: false,
    message,
    data: null,
    errors
  };
}

