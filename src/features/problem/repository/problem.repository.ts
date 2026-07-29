import { IProblemRepository } from './problem.repository.interface';
import { ProblemModel, ProblemDocument } from '../domain/problem.model';
import {
  Problem,
  CreateProblemInput,
  UpdateProblemInput,
  ProblemSearchOptions,
} from '../domain/problem.types';
import { ProblemDifficulty, ProblemStatus } from '../domain/problem.enums';
import { PaginatedResponse } from '@/types';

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

  async findAll(userId: string): Promise<Problem[]> {
    const documents = await ProblemModel.find({ userId }).lean().exec();
    return documents.map((doc) => this.mapToDomain(doc as unknown as ProblemDocument));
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

  async delete(userId: string, problemId: string): Promise<boolean> {
    const result = await ProblemModel.deleteOne({ _id: problemId, userId }).exec();
    return result.deletedCount > 0;
  }

  async archive(userId: string, problemId: string): Promise<boolean> {
    const result = await ProblemModel.updateOne(
      { _id: problemId, userId },
      { $set: { status: ProblemStatus.ARCHIVED } }
    ).exec();
    return result.modifiedCount > 0;
  }

  async findByUser(userId: string): Promise<Problem[]> {
    const documents = await ProblemModel.find({ userId }).lean().exec();
    return documents.map((doc) => this.mapToDomain(doc as unknown as ProblemDocument));
  }

  async findByDifficulty(userId: string, difficulty: ProblemDifficulty): Promise<Problem[]> {
    const documents = await ProblemModel.find({ userId, difficulty }).lean().exec();
    return documents.map((doc) => this.mapToDomain(doc as unknown as ProblemDocument));
  }

  async findByTopic(userId: string, topic: string): Promise<Problem[]> {
    const documents = await ProblemModel.find({ userId, topic }).lean().exec();
    return documents.map((doc) => this.mapToDomain(doc as unknown as ProblemDocument));
  }

  async findByStatus(userId: string, status: ProblemStatus): Promise<Problem[]> {
    const documents = await ProblemModel.find({ userId, status }).lean().exec();
    return documents.map((doc) => this.mapToDomain(doc as unknown as ProblemDocument));
  }

  async search(options: ProblemSearchOptions): Promise<PaginatedResponse<Problem>> {
    const {
      userId,
      query,
      difficulty,
      topic,
      status,
      platform,
      sortBy = 'createdAt',
      sortDir = 'desc',
      page = 1,
      limit = 10,
    } = options;

    const filter: Record<string, unknown> = { userId };

    if (query) {
      // Basic text search approximation via regex on title/topic
      filter.$or = [
        { title: { $regex: query, $options: 'i' } },
        { topic: { $regex: query, $options: 'i' } },
      ];
    }
    if (difficulty) filter.difficulty = difficulty;
    if (topic) filter.topic = topic;
    if (status) filter.status = status;
    if (platform) filter['source.platform'] = platform;

    const sortOption: Record<string, 1 | -1> = {
      [sortBy]: sortDir === 'asc' ? 1 : -1,
    };

    const skip = (page - 1) * limit;

    const [documents, totalDocs] = await Promise.all([
      ProblemModel.find(filter).sort(sortOption).skip(skip).limit(limit).lean().exec(),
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

  async exists(userId: string, problemId: string): Promise<boolean> {
    const count = await ProblemModel.countDocuments({ _id: problemId, userId }).exec();
    return count > 0;
  }

  /**
   * Helper to map a mongoose lean document to a pure domain Problem object.
   */
  private mapToDomain(doc: ProblemDocument): Problem {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
    const { _id, __v, ...rest } = doc as any; // Ignore mongo fields when mapping lean objects
    return {
      ...rest,
      id: String(_id),
    } as unknown as Problem;
  }
}
