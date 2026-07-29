import { PromptEngine } from '../../prompt';
import { IGenerationStrategy } from '../strategy';
import { GenerationRequest, GenerationResult } from '../types';
import { GenerationResultValidator } from '../validator';
import { GenerationMapper } from '../mapper';
import { UnsupportedGenerationTypeError, GenerationError } from '../errors';

export class GenerationPipeline {
  constructor(
    private readonly engine: PromptEngine,
    private readonly strategies: IGenerationStrategy[]
  ) {}

  /**
   * Orchestrates the standard AI Generation Execution sequence.
   */
  async execute(request: GenerationRequest): Promise<GenerationResult> {
    try {
      const strategy = this.strategies.find((s) => s.supports(request.type));

      if (!strategy) {
        throw new UnsupportedGenerationTypeError(request.type);
      }

      const prompt = strategy.buildPrompt(request.context);

      const startTime = Date.now();
      const aiResponse = await this.engine.execute(prompt);
      const executionTimeMs = Date.now() - startTime;

      GenerationResultValidator.validateContent(aiResponse);

      return GenerationMapper.toResult(request.type, aiResponse, prompt.version, executionTimeMs);
    } catch (error) {
      if (error instanceof Error) {
        if (
          error instanceof UnsupportedGenerationTypeError ||
          error instanceof GenerationError ||
          error.name === 'InvalidGenerationResultError' ||
          error.name === 'PromptValidationError' ||
          error.name === 'AIProviderError' ||
          error.name === 'AIResponseError' ||
          error.name === 'AIRateLimitError'
        ) {
          throw error;
        }
        throw new GenerationError(error.message);
      }
      throw new GenerationError('Unknown generation failure');
    }
  }
}
