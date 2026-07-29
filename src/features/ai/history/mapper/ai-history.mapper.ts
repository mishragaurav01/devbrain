import { GenerationResult, GenerationType } from '../../generation';
import { AIHistory } from '../domain';

export class AIHistoryMapper {
  /**
   * Transforms structural Pack 6 outputs into compliant Pack 8 persistence payloads purely natively.
   */
  static fromResult(
    problemId: string,
    result: GenerationResult
  ): Omit<AIHistory, 'id' | 'createdAt'> {
    return {
      problemId,
      generationType: result.type as GenerationType,
      content: result.content,
      promptVersion: result.metadata?.promptVersion
        ? String(result.metadata.promptVersion)
        : '1.0.0',
      generatedAt: result.metadata?.generatedAt
        ? new Date(result.metadata.generatedAt as string)
        : new Date(),
      provider: 'openai', // Abstract context default since generic mappings aren't directly injected currently
      model: 'system-default',
    };
  }
}
