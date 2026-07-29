import { AppError } from '@/lib/errors';
import { HttpStatus } from '@/constants/status';

export class AIProviderError extends AppError {
  constructor(
    message: string,
    public readonly provider: string
  ) {
    super(`[${provider}] ${message}`, HttpStatus.BAD_GATEWAY);
  }
}

export class AIConfigurationError extends AppError {
  constructor(message: string) {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

export class AIRateLimitError extends AppError {
  constructor(public readonly provider: string) {
    super(`[${provider}] Rate limit exceeded`, HttpStatus.TOO_MANY_REQUESTS);
  }
}

export class AIResponseError extends AppError {
  constructor(
    message: string,
    public readonly provider: string
  ) {
    super(`[${provider}] Invalid response: ${message}`, HttpStatus.BAD_GATEWAY);
  }
}
