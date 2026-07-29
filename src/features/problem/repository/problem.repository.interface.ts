import { Problem, CreateProblemInput, UpdateProblemInput } from '../domain/problem.types';
import { ProblemDifficulty, ProblemStatus } from '../domain/problem.enums';
import { PaginatedResponse, PaginationOptions } from '@/types';

export interface IProblemRepository {
  create(userId: string, data: CreateProblemInput): Promise<Problem>;
  findById(userId: string, problemId: string): Promise<Problem | null>;
  findAll(userId: string, options?: PaginationOptions): Promise<PaginatedResponse<Problem>>;
  update(userId: string, problemId: string, data: UpdateProblemInput): Promise<Problem | null>;
  softDelete(userId: string, problemId: string): Promise<boolean>;
  updateStatus(userId: string, problemId: string, status: ProblemStatus): Promise<boolean>;
  findByUser(userId: string, options?: PaginationOptions): Promise<PaginatedResponse<Problem>>;
  findByDifficulty(
    userId: string,
    difficulty: ProblemDifficulty,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>>;
  findByTopic(
    userId: string,
    topic: string,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>>;
  findByStatus(
    userId: string,
    status: ProblemStatus,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>>;
  exists(userId: string, problemId: string): Promise<boolean>;
}
