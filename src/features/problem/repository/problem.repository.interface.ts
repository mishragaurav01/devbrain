import {
  Problem,
  CreateProblemInput,
  UpdateProblemInput,
  ProblemSearchOptions,
} from '../domain/problem.types';
import { ProblemDifficulty, ProblemStatus } from '../domain/problem.enums';
import { PaginatedResponse } from '@/types';

export interface IProblemRepository {
  create(userId: string, data: CreateProblemInput): Promise<Problem>;
  findById(userId: string, problemId: string): Promise<Problem | null>;
  findAll(userId: string): Promise<Problem[]>;
  update(userId: string, problemId: string, data: UpdateProblemInput): Promise<Problem | null>;
  delete(userId: string, problemId: string): Promise<boolean>;
  archive(userId: string, problemId: string): Promise<boolean>;
  findByUser(userId: string): Promise<Problem[]>;
  findByDifficulty(userId: string, difficulty: ProblemDifficulty): Promise<Problem[]>;
  findByTopic(userId: string, topic: string): Promise<Problem[]>;
  findByStatus(userId: string, status: ProblemStatus): Promise<Problem[]>;
  search(options: ProblemSearchOptions): Promise<PaginatedResponse<Problem>>;
  exists(userId: string, problemId: string): Promise<boolean>;
}
