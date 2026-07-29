import { GenerationType, GenerationResult } from '../types';
import { AIResponse } from '../../provider';

export class GenerationMapper {
  /**
   * Pure mapper function composing agnostic AI results into distinctly typed Generation Result constructs.
   */
  static toResult(
    type: GenerationType,
    response: AIResponse,
    promptVersion: string,
    executionTimeMs: number
  ): GenerationResult {
    return {
      type,
      content: response.content,
      metadata: Object.freeze({
        promptVersion,
        generatedAt: new Date().toISOString(),
        executionTimeMs,
        usage: response.usage,
      }),
    };
  }
}
