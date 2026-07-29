import { IProblemRepository } from '../repository/problem.repository.interface';
import { IProblemService } from './problem.service.interface';
import { CreateProblemDTO, UpdateProblemDTO } from '../dto';
import { Problem } from '../domain/problem.types';
import { ProblemMapper } from '../mapper';
import { ConflictError, NotFoundError, ValidationError } from '@/lib/errors';
import { ProblemStatus } from '../domain/problem.enums';

export class ProblemService implements IProblemService {
  constructor(private readonly problemRepository: IProblemRepository) {}

  async createProblem(userId: string, data: CreateProblemDTO): Promise<Problem> {
    if (!userId) {
      throw new ValidationError('UserId is required.');
    }

    // Convert to domain format explicitly dropping unauthorized payload entries like aiOutput
    const domainInput = ProblemMapper.toDomainCreate(data);

    // Business Rule: Ensure slug is unique per user natively
    try {
      return await this.problemRepository.create(userId, domainInput);
    } catch (error: unknown) {
      // 11000 is Mongo's duplicate key error
      if (typeof error === 'object' && error !== null) {
        const mongoError = error as { code?: number; keyPattern?: { slug?: number } };
        if (
          mongoError.code === 11000 &&
          mongoError.keyPattern &&
          mongoError.keyPattern.slug === 1
        ) {
          throw new ConflictError(`A problem with the slug '${data.slug}' already exists.`);
        }
      }
      throw error;
    }
  }

  async getProblemById(userId: string, problemId: string): Promise<Problem> {
    const problem = await this.problemRepository.findById(userId, problemId);
    if (!problem) {
      throw new NotFoundError(`Problem with ID ${problemId} not found.`);
    }
    return problem;
  }

  async getAllProblemsForUser(userId: string): Promise<Problem[]> {
    // Pagination is out of scope for API layer presently. We just take default bounds.
    const paginatedResult = await this.problemRepository.findByUser(userId, {
      limit: 1000,
      page: 1,
    });
    return paginatedResult.docs;
  }

  async updateProblem(userId: string, problemId: string, data: UpdateProblemDTO): Promise<Problem> {
    const existing = await this.problemRepository.findById(userId, problemId);
    if (!existing) {
      throw new NotFoundError(`Problem with ID ${problemId} not found.`);
    }

    if (existing.status === ProblemStatus.DELETED) {
      throw new ValidationError('Cannot update a deleted problem.');
    }

    const domainInput = ProblemMapper.toDomainUpdate(data);

    // Filter out undefined payload properties so we don't overwrite with nulls
    const cleanUpdate = Object.fromEntries(
      Object.entries(domainInput).filter(([, v]) => v !== undefined)
    );

    if (Object.keys(cleanUpdate).length === 0) {
      return existing;
    }

    const updated = await this.problemRepository.update(userId, problemId, cleanUpdate);
    if (!updated) {
      throw new NotFoundError(`Problem with ID ${problemId} not found.`);
    }

    return updated;
  }

  async updateProblemStatus(
    userId: string,
    problemId: string,
    status: ProblemStatus
  ): Promise<boolean> {
    const existing = await this.problemRepository.findById(userId, problemId);
    if (!existing) {
      throw new NotFoundError(`Problem with ID ${problemId} not found.`);
    }

    // Business logic: Ensure invalid transitions don't occur.
    if (!Object.values(ProblemStatus).includes(status)) {
      throw new ValidationError(`Invalid status: ${status}`);
    }

    if (existing.status === ProblemStatus.DELETED && status !== ProblemStatus.DELETED) {
      throw new ValidationError('Cannot change status of a deleted problem.');
    }

    const success = await this.problemRepository.updateStatus(userId, problemId, status);
    return success;
  }

  async deleteProblem(userId: string, problemId: string): Promise<boolean> {
    const existing = await this.problemRepository.findById(userId, problemId);
    if (!existing) {
      throw new NotFoundError(`Problem with ID ${problemId} not found.`);
    }

    // Idempotent: If it's already deleted, just return true
    if (existing.status === ProblemStatus.DELETED) {
      return true;
    }

    // Perform soft delete, no hard destruction
    return this.problemRepository.updateStatus(userId, problemId, ProblemStatus.DELETED);
  }
}
