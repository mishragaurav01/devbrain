import { NextRequest, NextResponse } from 'next/server';
import { IProblemService } from '../service';
import { ProblemMapper } from '../mapper';
import { createProblemSchema, updateProblemSchema } from '../validation';
import { validate } from '@/lib/validation';
import { successResponse, errorResponse } from '@/lib/responses';
import { ProblemStatus } from '../domain/problem.enums';
import { z } from 'zod';

export class ProblemController {
  constructor(private readonly problemService: IProblemService) {}

  async create(req: NextRequest, userId: string): Promise<NextResponse> {
    const body = await req.json();
    const validationResult = validate(createProblemSchema, body);

    if (!validationResult.success) {
      return NextResponse.json(errorResponse('Validation failed', validationResult.errors), {
        status: 400,
      });
    }

    const problem = await this.problemService.createProblem(userId, validationResult.data);
    const dto = ProblemMapper.toResponse(problem);
    return NextResponse.json(successResponse(dto, 'Problem created successfully'), {
      status: 201,
    });
  }

  async getAllForUser(req: NextRequest, userId: string): Promise<NextResponse> {
    const problems = await this.problemService.getAllProblemsForUser(userId);
    const dtos = ProblemMapper.toResponseList(problems);
    return NextResponse.json(successResponse(dtos, 'Problems retrieved successfully'), {
      status: 200,
    });
  }

  async getById(req: NextRequest, userId: string, problemId: string): Promise<NextResponse> {
    const problem = await this.problemService.getProblemById(userId, problemId);
    const dto = ProblemMapper.toResponse(problem);
    return NextResponse.json(successResponse(dto, 'Problem retrieved successfully'), {
      status: 200,
    });
  }

  async update(req: NextRequest, userId: string, problemId: string): Promise<NextResponse> {
    const body = await req.json();
    const validationResult = validate(updateProblemSchema, body);

    if (!validationResult.success) {
      return NextResponse.json(errorResponse('Validation failed', validationResult.errors), {
        status: 400,
      });
    }

    const problem = await this.problemService.updateProblem(
      userId,
      problemId,
      validationResult.data
    );
    const dto = ProblemMapper.toResponse(problem);
    return NextResponse.json(successResponse(dto, 'Problem updated successfully'), {
      status: 200,
    });
  }

  async updateStatus(req: NextRequest, userId: string, problemId: string): Promise<NextResponse> {
    const body = await req.json();
    const schema = z.object({ status: z.nativeEnum(ProblemStatus) });
    const validationResult = validate(schema, body);

    if (!validationResult.success) {
      return NextResponse.json(errorResponse('Validation failed', validationResult.errors), {
        status: 400,
      });
    }

    await this.problemService.updateProblemStatus(userId, problemId, validationResult.data.status);
    return NextResponse.json(successResponse(null, 'Problem status updated successfully'), {
      status: 200,
    });
  }

  async delete(req: NextRequest, userId: string, problemId: string): Promise<NextResponse> {
    await this.problemService.deleteProblem(userId, problemId);
    return NextResponse.json(successResponse(null, 'Problem functionally deleted successfully'), {
      status: 200,
    });
  }
}
