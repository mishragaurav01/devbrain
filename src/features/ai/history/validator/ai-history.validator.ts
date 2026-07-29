import { GenerationType } from '../../generation';
import { ValidationError } from '@/lib/errors';
import { AIHistoryError } from '../errors';

export class AIHistoryValidator {
  /**
   * Pre-flight persistence validation securing downstream integrity boundaries.
   */
  static validateSaveRequest(data: {
    problemId?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    generationType?: any;
    content?: string;
    promptVersion?: string;
    provider?: string;
    model?: string;
  }): void {
    if (!data.problemId || data.problemId.trim() === '') {
      throw new ValidationError('Problem ID is intrinsically required for AI History mapping.');
    }

    if (!data.content || data.content.trim() === '') {
      throw new AIHistoryError('Empty AI generation content cannot be persisted chronologically.');
    }

    if (!data.generationType || !Object.values(GenerationType).includes(data.generationType)) {
      if (typeof data.generationType !== 'string' || data.generationType.trim() === '') {
        throw new ValidationError(
          `Unsupported generation mapping resolution request: ${String(data.generationType)}`
        );
      }
    }
  }
}
