import { GenerationType } from '../types';
import { Prompt } from '../../prompt';

export interface IGenerationStrategy {
  /**
   * Determines if this strategy maps strictly securely against the targeted generation task type.
   */
  supports(type: GenerationType): boolean;

  /**
   * Converts agnostic dictionary contexts into explicitly composed Prompt objects orchestrating Builder outputs.
   */
  buildPrompt(context: Record<string, unknown>): Prompt;
}
