import { GenerationType } from '../../generation/types';

export interface AIHistory {
  id: string;
  problemId: string;
  generationType: GenerationType;
  content: string;
  promptVersion: string;
  provider: string;
  model: string;
  generatedAt: Date;
  createdAt: Date;
}
