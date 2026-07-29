import { NextRequest, NextResponse } from 'next/server';
import { errorResponse } from '@/lib/responses';

export type RouteHandler<T = unknown> = (req: NextRequest, context: T) => Promise<NextResponse>;

export const asyncHandler = <T = unknown>(handler: RouteHandler<T>): RouteHandler<T> => {
  return async (req: NextRequest, context: T): Promise<NextResponse> => {
    try {
      return await handler(req, context);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const statusCode = err.statusCode || 500;
      const response = errorResponse(err.message || 'Internal Server Error', err);
      return NextResponse.json(response, { status: statusCode });
    }
  };
};
