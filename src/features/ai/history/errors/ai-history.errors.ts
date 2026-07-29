import { AppError } from '@/lib/errors';
import { HttpStatus } from '@/constants/status';

export class AIHistoryError extends AppError {
  constructor(message: string) {
    super(`AI History Error: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

export class AIHistoryPersistenceError extends AppError {
  constructor(message: string) {
    super(`AI History Persistence Failed: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

export class AIHistoryNotFoundError extends AppError {
  constructor(problemId: string, type?: string) {
    super(
      `No AI history found for problem ${problemId}${type ? ` and type ${type}` : ''}`,
      HttpStatus.NOT_FOUND
    );
  }
}
