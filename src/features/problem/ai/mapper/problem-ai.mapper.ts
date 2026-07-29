import { Problem } from '../../domain/problem.types';
import { ProblemAIResponseDTO } from '../dto/ai-response.dto';
import { GenerationResult } from '../../../ai/generation/types';

export class ProblemAIMapper {
  /**
   * Filters domain Problem entities solely mapped into generic, uncoupled String/Dict configurations purely.
   */
  static toContext(problem: Problem): Record<string, unknown> {
    return {
      title: problem.title,
      difficulty: problem.difficulty,
      topic: problem.topic,
      pattern: problem.pattern,
      language: problem.language,
      code: problem.code,
      approach: problem.approach,
      timeComplexity: problem.timeComplexity,
      spaceComplexity: problem.spaceComplexity,
    };
  }

  /**
   * Drops Provider logic footprint metadata encapsulating strictly for UI consumption safely.
   */
  static toResponseDTO(result: GenerationResult): ProblemAIResponseDTO {
    return {
      type: result.type,
      content: result.content,
      generatedAt: result.metadata?.generatedAt
        ? new Date(result.metadata.generatedAt as string)
        : new Date(),
    };
  }
}
