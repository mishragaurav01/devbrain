import { AppError } from '@/lib/errors';
import { HttpStatus } from '@/constants/status';

export class GenerationError extends AppError {
  constructor(message: string) {
    super(`Generation Error: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

export class InvalidGenerationResultError extends AppError {
  constructor(message: string) {
    super(`Invalid Generation Result: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

export class UnsupportedGenerationTypeError extends AppError {
  constructor(type: string) {
    super(`Unsupported Generation Type: ${type}`, HttpStatus.BAD_REQUEST);
  }
}
