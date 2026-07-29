import { AIRequest, AIResponse, ProviderHealth } from './provider.types';

export interface IAIProvider {
  /**
   * Generates a raw text response strictly decoupled from parsing layers.
   */
  generate(request: AIRequest): Promise<AIResponse>;

  /**
   * Evaluates connectivity and provider operational status.
   */
  healthCheck(): Promise<ProviderHealth>;
}
