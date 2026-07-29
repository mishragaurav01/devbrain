import { Schema, model } from 'mongoose';
import { IAIHistoryRepository } from './ai-history.repository.interface';
import { AIHistory } from '../domain';
import { GenerationType } from '../../generation';
import { AIHistoryPersistenceError } from '../errors';

const aiHistorySchema = new Schema(
  {
    problemId: { type: String, required: true, index: true },
    generationType: { type: String, enum: Object.values(GenerationType), required: true },
    content: { type: String, required: true },
    promptVersion: { type: String, required: true },
    provider: { type: String, required: true },
    model: { type: String, required: true },
    generatedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

aiHistorySchema.index({ problemId: 1, _id: -1 });
aiHistorySchema.index({ problemId: 1, generationType: 1, _id: -1 });

const AIHistoryModel =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).AIHistoryModel || model('AIHistory', aiHistorySchema);

if (process.env.NODE_ENV !== 'production') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).AIHistoryModel = AIHistoryModel;
}

export class AIHistoryRepository implements IAIHistoryRepository {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapDocument(doc: any): AIHistory {
    return Object.freeze({
      id: doc._id.toString(),
      problemId: doc.problemId,
      generationType: doc.generationType as GenerationType,
      content: doc.content,
      promptVersion: doc.promptVersion,
      provider: doc.provider,
      model: doc.model,
      generatedAt: doc.generatedAt,
      createdAt: doc.createdAt,
    });
  }

  async save(data: Omit<AIHistory, 'id' | 'createdAt'>): Promise<AIHistory> {
    try {
      const doc = await AIHistoryModel.create(data);
      return this.mapDocument(doc);
    } catch (error) {
      throw new AIHistoryPersistenceError(
        error instanceof Error ? error.message : 'Database driver failure'
      );
    }
  }

  async findById(id: string): Promise<AIHistory | null> {
    const doc = await AIHistoryModel.findById(id).lean().exec();
    return doc ? this.mapDocument(doc) : null;
  }

  async findLatest(problemId: string): Promise<AIHistory | null> {
    const doc = await AIHistoryModel.findOne({ problemId }).sort({ _id: -1 }).lean().exec();
    return doc ? this.mapDocument(doc) : null;
  }

  async findByProblem(problemId: string): Promise<AIHistory[]> {
    const docs = await AIHistoryModel.find({ problemId }).sort({ _id: -1 }).lean().exec();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return docs.map((doc: any) => this.mapDocument(doc));
  }

  async findByGenerationType(problemId: string, type: GenerationType): Promise<AIHistory[]> {
    const docs = await AIHistoryModel.find({ problemId, generationType: type })
      .sort({ _id: -1 })
      .lean()
      .exec();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return docs.map((doc: any) => this.mapDocument(doc));
  }

  async deleteByProblem(problemId: string): Promise<boolean> {
    try {
      const result = await AIHistoryModel.deleteMany({ problemId });
      return result.acknowledged;
    } catch (error) {
      throw new AIHistoryPersistenceError(
        error instanceof Error ? error.message : 'Delete operations failed'
      );
    }
  }
}
