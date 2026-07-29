export enum GenerationType {
  EXPLANATION = 'EXPLANATION',
  HINT = 'HINT',
  SUMMARY = 'SUMMARY',
}

export interface GenerationRequest {
  type: GenerationType;
  context: Record<string, unknown>;
}

export interface GenerationMetadata {
  promptVersion: string;
  generatedAt: string;
  executionTimeMs: number;
  [key: string]: unknown;
}

export interface GenerationResult {
  type: GenerationType;
  content: string;
  metadata?: GenerationMetadata;
}
