import OpenAI from 'openai';
import { IAIProvider } from './ai-provider.interface';
import { AIRequest, AIResponse, ProviderHealth } from './provider.types';
import { getAIConfig, AIConfig } from '../config';
import {
  AIProviderError,
  AIRateLimitError,
  AIResponseError,
  AIConfigurationError,
} from '../errors';

export class OpenAIProvider implements IAIProvider {
  private openai: OpenAI;
  private config: AIConfig;
  private readonly providerName = 'OPENAI';

  constructor() {
    this.config = getAIConfig();

    if (!this.config.OPENAI_API_KEY) {
      throw new AIConfigurationError('OpenAI API Key is missing');
    }

    this.openai = new OpenAI({
      apiKey: this.config.OPENAI_API_KEY,
      timeout: this.config.AI_TIMEOUT_MS,
      maxRetries: this.config.AI_RETRY_LIMIT,
    });
  }

  async generate(request: AIRequest): Promise<AIResponse> {
    try {
      const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [];

      if (request.systemPrompt) {
        messages.push({ role: 'system', content: request.systemPrompt });
      }

      messages.push({ role: 'user', content: request.userPrompt });

      const response = await this.openai.chat.completions.create({
        model: request.model || this.config.AI_MODEL,
        temperature: request.temperature ?? this.config.AI_TEMPERATURE,
        max_tokens: request.maxTokens || this.config.AI_MAX_TOKENS,
        messages,
      });

      const content = response.choices[0]?.message?.content;

      if (!content) {
        throw new AIResponseError('Empty response from model', this.providerName);
      }

      return {
        content,
        usage: response.usage
          ? {
              inputTokens: response.usage.prompt_tokens,
              outputTokens: response.usage.completion_tokens,
              totalTokens: response.usage.total_tokens,
            }
          : undefined,
      };
    } catch (error) {
      this.handleOpenAIError(error);
    }
  }

  async healthCheck(): Promise<ProviderHealth> {
    const start = Date.now();
    try {
      // Lightest call available to just verify credentials
      await this.openai.models.list();
      const latency = Date.now() - start;
      return {
        healthy: true,
        provider: this.providerName,
        latency,
        model: this.config.AI_MODEL,
      };
    } catch {
      return {
        healthy: false,
        provider: this.providerName,
        model: this.config.AI_MODEL,
      };
    }
  }

  /**
   * Helper to map OpenAI SDK errors consistently to Domain Errors
   */
  private handleOpenAIError(error: unknown): never {
    if (error instanceof OpenAI.APIError) {
      switch (error.status) {
        case 429:
          throw new AIRateLimitError(this.providerName);
        case 401:
          throw new AIProviderError('Invalid API Key', this.providerName);
        case 400:
          throw new AIProviderError(`Bad Request: ${error.message}`, this.providerName);
        default:
          throw new AIProviderError(
            `API Error [${error.status}]: ${error.message}`,
            this.providerName
          );
      }
    }

    if (error instanceof Error) {
      throw new AIProviderError(error.message, this.providerName);
    }

    throw new AIProviderError('Unknown error occurred', this.providerName);
  }
}
