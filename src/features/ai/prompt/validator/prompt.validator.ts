import { z } from 'zod';
import { Prompt } from '../templates';
import { PromptVersion } from '../version';

export class PromptValidationError extends Error {
  constructor(message: string) {
    super(`Prompt Validation Failed: ${message}`);
    this.name = 'PromptValidationError';
  }
}

export const promptSchema = z.object({
  version: z
    .string()
    .refine((val) => PromptVersion.isValid(val), { message: 'Invalid version format' }),
  systemPrompt: z.string().min(1, 'System prompt cannot be empty'),
  userPrompt: z
    .string()
    .min(1, 'User prompt cannot be empty')
    .max(128000, 'User prompt exceeds maximum safe bounds'), // Using large safe upper bound dynamically
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export class PromptValidator {
  /**
   * Validates a composed Prompt payload natively resolving against strict Zod typings.
   */
  static validate(prompt: unknown): asserts prompt is Prompt {
    const result = promptSchema.safeParse(prompt);

    if (!result.success) {
      throw new PromptValidationError(result.error.issues.map((issue) => issue.message).join(', '));
    }
  }
}
