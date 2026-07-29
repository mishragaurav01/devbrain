export interface PromptMetadata {
  feature?: string;
  author?: string;
  createdAt?: string;
  tags?: string[];
  [key: string]: unknown;
}

export interface Prompt {
  readonly version: string;
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly metadata?: PromptMetadata;
}
