import { z } from 'zod';
import { InvalidGenerationResultError } from '../errors';

const aiResponseSchema = z.object({
  content: z.string().min(1, 'Generated text explicitly returned empty'),
});

export class GenerationResultValidator {
  /**
   * Verifies that the payload received from Prompt Engine successfully contains safe standard completion outputs natively.
   */
  static validateContent(payload: unknown): void {
    const result = aiResponseSchema.safeParse(payload);

    if (!result.success) {
      throw new InvalidGenerationResultError(result.error.issues.map((i) => i.message).join(', '));
    }
  }
}
