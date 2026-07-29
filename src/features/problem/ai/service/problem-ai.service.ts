import { IProblemRepository } from '../../repository/problem.repository.interface';
import { GenerationPipeline, GenerationType, AIHistoryService } from '../../../ai';
import { ProblemAIResponseDTO } from '../dto';
import { ProblemAIMapper } from '../mapper';
import { ProblemAIValidator } from '../validator';
import { ProblemAIError, UnsupportedProblemGenerationError } from '../errors';

export class ProblemAIService {
  constructor(
    private readonly problemRepository: IProblemRepository,
    private readonly generationPipeline: GenerationPipeline,
    private readonly historyService: AIHistoryService
  ) {}

  async generateExplanation(userId: string, problemId: string): Promise<ProblemAIResponseDTO> {
    return this.generate(userId, problemId, GenerationType.EXPLANATION);
  }

  async generateHint(userId: string, problemId: string): Promise<ProblemAIResponseDTO> {
    return this.generate(userId, problemId, GenerationType.HINT);
  }

  async generateSummary(userId: string, problemId: string): Promise<ProblemAIResponseDTO> {
    return this.generate(userId, problemId, GenerationType.SUMMARY);
  }

  async generateApproach(userId: string, problemId: string): Promise<ProblemAIResponseDTO> {
    return this.generate(userId, problemId, 'APPROACH' as GenerationType);
  }

  async generateRevisionNotes(userId: string, problemId: string): Promise<ProblemAIResponseDTO> {
    return this.generate(userId, problemId, 'REVISION_NOTES' as GenerationType);
  }

  async generateComplexityAnalysis(
    userId: string,
    problemId: string
  ): Promise<ProblemAIResponseDTO> {
    return this.generate(userId, problemId, 'COMPLEXITY_ANALYSIS' as GenerationType);
  }

  /**
   * Internal shared orchestration workflow decoupled natively securely bypassing payload bloat.
   */
  private async generate(
    userId: string,
    problemId: string,
    generationType: GenerationType
  ): Promise<ProblemAIResponseDTO> {
    try {
      const problem = await this.problemRepository.findById(userId, problemId);

      ProblemAIValidator.validateForGeneration(problem);

      const context = ProblemAIMapper.toContext(problem!);

      const result = await this.generationPipeline.execute({
        type: generationType,
        context,
      });

      // Persist content boundaries mapping securely.
      await this.historyService.saveGeneration(problemId, result);

      return ProblemAIMapper.toResponseDTO(result);
    } catch (error) {
      if (error instanceof Error) {
        if (
          error.name === 'NotFoundError' ||
          error.name === 'ValidationError' ||
          error.name === 'ProblemAIError' ||
          error.name === 'UnsupportedProblemGenerationError'
        ) {
          throw error;
        }

        if (error.name === 'UnsupportedGenerationTypeError') {
          throw new UnsupportedProblemGenerationError(generationType);
        }

        throw new ProblemAIError(error.message);
      }
      throw new ProblemAIError('Unknown generation failure');
    }
  }
}
