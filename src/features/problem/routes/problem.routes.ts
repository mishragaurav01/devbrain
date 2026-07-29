import { NextRequest } from 'next/server';
import { problemContainer } from '@/container/problem.container';
import { asyncHandler } from '@/lib/utils/async-handler';
import { ValidationError } from '@/lib/errors';

const extractUserId = (req: NextRequest): string => {
  const userId = req.headers.get('x-user-id');
  if (!userId) {
    throw new ValidationError('x-user-id header is required');
  }
  return userId;
};

export const ProblemRoutes = {
  create: asyncHandler(async (req: NextRequest) => {
    const userId = extractUserId(req);
    const controller = await problemContainer.getController();
    return controller.create(req, userId);
  }),

  getAll: asyncHandler(async (req: NextRequest) => {
    const userId = extractUserId(req);
    const controller = await problemContainer.getController();
    return controller.getAllForUser(req, userId);
  }),

  // Next.js passes dynamic route segments via the second parameter: { params: { id: string } }
  getById: asyncHandler(
    async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
      const userId = extractUserId(req);
      const controller = await problemContainer.getController();
      const { id } = await params;
      return controller.getById(req, userId, id);
    }
  ),

  update: asyncHandler(
    async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
      const userId = extractUserId(req);
      const controller = await problemContainer.getController();
      const { id } = await params;
      return controller.update(req, userId, id);
    }
  ),

  updateStatus: asyncHandler(
    async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
      const userId = extractUserId(req);
      const controller = await problemContainer.getController();
      const { id } = await params;
      return controller.updateStatus(req, userId, id);
    }
  ),

  delete: asyncHandler(
    async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
      const userId = extractUserId(req);
      const controller = await problemContainer.getController();
      const { id } = await params;
      return controller.delete(req, userId, id);
    }
  ),
};
