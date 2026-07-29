import { IAIHistoryRepository } from '../repository';
import { GenerationResult, GenerationType } from '../../generation';
import { AIHistoryMapper } from '../mapper';
import { AIHistoryValidator } from '../validator';
import { AIHistory } from '../domain';
import { AIHistoryError, AIHistoryNotFoundError } from '../errors';

export class AIHistoryService {
  constructor(private readonly repository: IAIHistoryRepository) {}

  /**
   * Evaluates and records the generated output against history tracking mapping properly.
   */
  async saveGeneration(problemId: string, result: GenerationResult): Promise<AIHistory> {
    try {
      const payload = AIHistoryMapper.fromResult(problemId, result);

      AIHistoryValidator.validateSaveRequest(payload);

      return await this.repository.save(payload);
    } catch (error) {
      if (
        error instanceof Error &&
        (error.name === 'ValidationError' ||
          error.name === 'AIHistoryPersistenceError' ||
          error.name === 'AIHistoryError')
      ) {
        throw error;
      }
      throw new AIHistoryError(
        error instanceof Error ? error.message : 'Unknown save extraction failure'
      );
    }
  }

  async getLatestGeneration(problemId: string): Promise<AIHistory> {
    const history = await this.repository.findLatest(problemId);
    if (!history) {
      throw new AIHistoryNotFoundError(problemId);
    }
    return history;
  }

  async getGenerationHistory(problemId: string): Promise<AIHistory[]> {
    return this.repository.findByProblem(problemId);
  }

  async getGenerationHistoryByType(problemId: string, type: GenerationType): Promise<AIHistory[]> {
    return this.repository.findByGenerationType(problemId, type);
  }
}
