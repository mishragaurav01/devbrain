export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}

export interface AIRequest {
  systemPrompt?: string;
  userPrompt: string;
  temperature?: number;
  maxTokens?: number;
  model?: string;
}

export interface AIResponse {
  content: string;
  usage?: TokenUsage;
}

export interface ProviderHealth {
  healthy: boolean;
  provider: string;
  latency?: number;
  model?: string;
}
