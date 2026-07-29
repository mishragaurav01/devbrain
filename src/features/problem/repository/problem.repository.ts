import { IProblemRepository } from './problem.repository.interface';
import { ProblemModel, ProblemDocument } from '../domain/problem.model';
import { Problem, CreateProblemInput, UpdateProblemInput } from '../domain/problem.types';
import { ProblemDifficulty, ProblemStatus } from '../domain/problem.enums';
import { PaginatedResponse, PaginationOptions } from '@/types';

export class ProblemRepository implements IProblemRepository {
  async create(userId: string, data: CreateProblemInput): Promise<Problem> {
    const document = new ProblemModel({ ...data, userId });
    const saved = await document.save();
    return saved.toJSON() as Problem;
  }

  async findById(userId: string, problemId: string): Promise<Problem | null> {
    const document = await ProblemModel.findOne({ _id: problemId, userId }).lean().exec();
    return document ? this.mapToDomain(document as unknown as ProblemDocument) : null;
  }

  async findAll(userId: string, options?: PaginationOptions): Promise<PaginatedResponse<Problem>> {
    return this.paginateQuery(
      { userId },
      { page: options?.page || 1, limit: options?.limit || 10 }
    );
  }

  async update(
    userId: string,
    problemId: string,
    data: UpdateProblemInput
  ): Promise<Problem | null> {
    const document = await ProblemModel.findOneAndUpdate(
      { _id: problemId, userId },
      { $set: data },
      { new: true, runValidators: true }
    )
      .lean()
      .exec();
    return document ? this.mapToDomain(document as unknown as ProblemDocument) : null;
  }

  async softDelete(userId: string, problemId: string): Promise<boolean> {
    const result = await ProblemModel.updateOne(
      { _id: problemId, userId },
      { $set: { status: ProblemStatus.DELETED } }
    ).exec();
    return result.modifiedCount > 0;
  }

  async updateStatus(userId: string, problemId: string, status: ProblemStatus): Promise<boolean> {
    const result = await ProblemModel.updateOne(
      { _id: problemId, userId },
      { $set: { status } }
    ).exec();
    return result.modifiedCount > 0;
  }

  async findByUser(
    userId: string,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>> {
    return this.paginateQuery(
      { userId },
      { page: options?.page || 1, limit: options?.limit || 10 }
    );
  }

  async findByDifficulty(
    userId: string,
    difficulty: ProblemDifficulty,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>> {
    return this.paginateQuery(
      { userId, difficulty },
      { page: options?.page || 1, limit: options?.limit || 10 }
    );
  }

  async findByTopic(
    userId: string,
    topic: string,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>> {
    return this.paginateQuery(
      { userId, topic },
      { page: options?.page || 1, limit: options?.limit || 10 }
    );
  }

  async findByStatus(
    userId: string,
    status: ProblemStatus,
    options?: PaginationOptions
  ): Promise<PaginatedResponse<Problem>> {
    return this.paginateQuery(
      { userId, status },
      { page: options?.page || 1, limit: options?.limit || 10 }
    );
  }

  async exists(userId: string, problemId: string): Promise<boolean> {
    const count = await ProblemModel.countDocuments({ _id: problemId, userId }).exec();
    return count > 0;
  }

  /**
   * Internal generic pagination helper
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private async paginateQuery(
    filter: Record<string, any>,
    options: PaginationOptions
  ): Promise<PaginatedResponse<Problem>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [documents, totalDocs] = await Promise.all([
      ProblemModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean().exec(),
      ProblemModel.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(totalDocs / limit);

    return {
      docs: documents.map((doc) => this.mapToDomain(doc as unknown as ProblemDocument)),
      totalDocs,
      limit,
      page,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }

  /**
   * Helper to map a mongoose lean document to a pure domain Problem object.
   */
  private mapToDomain(doc: ProblemDocument): Problem {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
    const { _id, __v, ...rest } = doc as unknown as any;
    return {
      ...rest,
      id: String(_id),
    } as unknown as Problem;
  }
}
