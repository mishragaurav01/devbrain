import { GenerationType } from '../../../ai/generation/types';

export interface ProblemAIResponseDTO {
  type: GenerationType | string;
  content: string;
  generatedAt: Date;
}
