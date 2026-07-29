export const APPLICATION_NAME = 'DevBrain';

export const DEFAULT_PAGINATION = {
  PAGE: 1,
  LIMIT: 10,
};

export const SUPPORTED_LANGUAGES = [
  'typescript',
  'javascript',
  'python',
  'go',
  'rust',
  'java',
  'c++',
] as const;

export const DIFFICULTY_LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'] as const;

export const STATUS_VALUES = ['active', 'inactive', 'pending', 'archived'] as const;

export const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TEST: 'test',
} as const;
