export const AI_PROVIDERS = {
  OPENAI: 'openai',
  GEMINI: 'gemini',
  CLAUDE: 'claude',
} as const;

export type SupportedAIProvider = (typeof AI_PROVIDERS)[keyof typeof AI_PROVIDERS];

export const AI_DEFAULTS = {
  MODEL: 'gpt-4o',
  TEMPERATURE: 0.5,
  MAX_TOKENS: 4096,
  TIMEOUT_MS: 30000,
  RETRY_LIMIT: 3,
} as const;
