import { ApiResponse } from '@/types';

export const successResponse = <T>(data: T, message: string = 'Success'): ApiResponse<T> => {
  return {
    success: true,
    message,
    data,
  };
};

export const errorResponse = (
  message: string = 'An error occurred',
  error?: unknown
): ApiResponse<null> => {
  return {
    success: false,
    message,
    error,
  };
};
