import { Problem } from '../../domain/problem.types';
import { ProblemStatus } from '../../domain/problem.enums';
import { NotFoundError, ValidationError } from '@/lib/errors';

export class ProblemAIValidator {
  /**
   * Evaluates problem preconditions securely ensuring AI generations only execute on valid payloads predictably.
   */
  static validateForGeneration(problem: Problem | null): asserts problem is Problem {
    if (!problem) {
      throw new NotFoundError('Problem not found for AI Generation mapping');
    }

    if (problem.status === ProblemStatus.DELETED) {
      throw new ValidationError('Cannot generate AI content for a deleted problem record');
    }

    if (!problem.code || problem.code.trim().length === 0) {
      throw new ValidationError(
        'Problem code is required for successful AI generation context mapping'
      );
    }
  }
}
