import { AppError } from '@/lib/errors';
import { HttpStatus } from '@/constants/status';

export class ProblemAIError extends AppError {
  constructor(message: string) {
    super(`Problem AI Service Error: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

export class UnsupportedProblemGenerationError extends AppError {
  constructor(type: string) {
    super(
      `Unsupported problem generation type dynamically invoked: ${type}`,
      HttpStatus.BAD_REQUEST
    );
  }
}
