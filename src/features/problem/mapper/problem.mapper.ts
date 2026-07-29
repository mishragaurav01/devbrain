import { Problem, CreateProblemInput, UpdateProblemInput } from '../domain/problem.types';
import { ProblemStatus } from '../domain/problem.enums';
import { CreateProblemDTO, UpdateProblemDTO, ProblemResponseDTO } from '../dto';

export class ProblemMapper {
  /**
   * Maps a UI-provided DTO into a valid Domain Input.
   */
  static toDomainCreate(dto: CreateProblemDTO): CreateProblemInput {
    // The mapper strips off anything malicious implicitly because
    // it explicitly remaps only exactly what is expected.
    return {
      slug: dto.slug,
      title: dto.title,
      source: dto.source,
      difficulty: dto.difficulty,
      topic: dto.topic,
      pattern: dto.pattern,
      language: dto.language,
      code: dto.code,
      approach: dto.approach,
      timeComplexity: dto.timeComplexity,
      spaceComplexity: dto.spaceComplexity,
      lessons: dto.lessons,
      mistakes: dto.mistakes,
      alternatives: dto.alternatives,
      notes: dto.notes,
      status: dto.status ?? ProblemStatus.ACTIVE,
    };
  }

  /**
   * Maps a UI-provided Patch DTO into a valid Domain Patch Input.
   */
  static toDomainUpdate(dto: UpdateProblemDTO): UpdateProblemInput {
    // Handling nested UpdateSourceDTO merging against expected Partial Domain bindings natively
    const source = dto.source?.platform
      ? { platform: dto.source.platform, url: dto.source.url }
      : undefined;

    return {
      title: dto.title,
      source: source,
      difficulty: dto.difficulty,
      topic: dto.topic,
      pattern: dto.pattern,
      language: dto.language,
      code: dto.code,
      approach: dto.approach,
      timeComplexity: dto.timeComplexity,
      spaceComplexity: dto.spaceComplexity,
      lessons: dto.lessons,
      mistakes: dto.mistakes,
      alternatives: dto.alternatives,
      notes: dto.notes,
      status: dto.status,
    };
  }

  /**
   * Maps a Domain Problem entity back into an API Response DTO.
   */
  static toResponse(problem: Problem): ProblemResponseDTO {
    return {
      id: problem.id as string,
      userId: problem.userId,
      slug: problem.slug,
      title: problem.title,
      source: problem.source,
      difficulty: problem.difficulty,
      topic: problem.topic,
      pattern: problem.pattern,
      language: problem.language,
      code: problem.code,
      approach: problem.approach,
      timeComplexity: problem.timeComplexity,
      spaceComplexity: problem.spaceComplexity,
      lessons: problem.lessons,
      mistakes: problem.mistakes,
      alternatives: problem.alternatives,
      notes: problem.notes,
      status: problem.status,
      aiOutput: problem.aiOutput
        ? {
            ...problem.aiOutput,
            generatedAt: problem.aiOutput.generatedAt.toISOString(),
          }
        : undefined,
      createdAt: (problem.createdAt as Date).toISOString(),
      updatedAt: (problem.updatedAt as Date).toISOString(),
    };
  }

  /**
   * Maps a list of Domain Problem entities into API Response DTOs.
   */
  static toResponseList(problems: Problem[]): ProblemResponseDTO[] {
    return problems.map(this.toResponse);
  }
}
