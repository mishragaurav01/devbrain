import { ApiResponse } from '@/types';

export const successResponse = <T>(
  data: T,
  message: string = 'Success',
  meta?: Record<string, unknown>
): ApiResponse<T> => {
  return {
    success: true,
    message,
    data,
    ...(meta && { meta }),
  };
};

export const errorResponse = (
  message: string = 'An error occurred',
  error?: unknown,
  meta?: Record<string, unknown>
): ApiResponse<null> => {
  return {
    success: false,
    message,
    error,
    ...(meta && { meta }),
  };
};
