export class AppError extends Error {
  constructor(public message: string) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string = 'Validation Error') {
    super(message);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource Not Found') {
    super(message);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized Access') {
    super(message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden Request') {
    super(message);
  }
}

export class ConflictError extends AppError {
  constructor(message: string = 'Resource Conflict') {
    super(message);
  }
}

export class InternalServerError extends AppError {
  constructor(message: string = 'Internal Server Error') {
    super(message);
  }
}
