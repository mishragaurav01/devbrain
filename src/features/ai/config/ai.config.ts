import { z } from 'zod';
import { AIConfigurationError } from '../errors';
import { AI_PROVIDERS, AI_DEFAULTS } from '../constants';

const aiConfigSchema = z.object({
  OPENAI_API_KEY: z.string().min(1, 'OpenAI API Key is required').optional(),
  AI_PROVIDER: z.nativeEnum(AI_PROVIDERS).default(AI_PROVIDERS.OPENAI),
  AI_MODEL: z.string().default(AI_DEFAULTS.MODEL),
  AI_TEMPERATURE: z.coerce.number().min(0).max(2).default(AI_DEFAULTS.TEMPERATURE),
  AI_MAX_TOKENS: z.coerce.number().positive().default(AI_DEFAULTS.MAX_TOKENS),
  AI_TIMEOUT_MS: z.coerce.number().positive().default(AI_DEFAULTS.TIMEOUT_MS),
  AI_RETRY_LIMIT: z.coerce.number().min(0).default(AI_DEFAULTS.RETRY_LIMIT),
});

export type AIConfig = z.infer<typeof aiConfigSchema>;

let cachedConfig: AIConfig | null = null;

export const getAIConfig = (): AIConfig => {
  if (cachedConfig) {
    return cachedConfig;
  }

  const parsed = aiConfigSchema.safeParse(process.env);

  if (!parsed.success) {
    throw new AIConfigurationError(
      `Invalid AI Configuration: ${parsed.error.issues.map((e) => e.message).join(', ')}`
    );
  }

  cachedConfig = parsed.data;
  return cachedConfig;
};
