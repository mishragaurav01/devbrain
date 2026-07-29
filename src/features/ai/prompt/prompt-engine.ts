import { IAIProvider, AIRequest, AIResponse } from '../provider';
import { Prompt } from './templates';
import { PromptValidator } from './validator';

export interface PromptEngineOptions {
  temperature?: number;
  maxTokens?: number;
  model?: string;
}

export class PromptEngine {
  constructor(private readonly provider: IAIProvider) {}

  /**
   * Executes an assembled Provider-Agnostic prompt strictly abstracting away internal networks natively.
   */
  async execute(prompt: Prompt, options?: PromptEngineOptions): Promise<AIResponse> {
    // 1. Strict formatting validation structurally verifying inputs safely.
    PromptValidator.validate(prompt);

    // 2. Direct AI Translation mappings
    const request: AIRequest = {
      systemPrompt: prompt.systemPrompt,
      userPrompt: prompt.userPrompt,
      temperature: options?.temperature,
      maxTokens: options?.maxTokens,
      model: options?.model,
    };

    // 3. Delegate to provider
    return this.provider.generate(request);
  }
}
