import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from '../domain/problem.enums';

export interface SourceDTO {
  platform: ProblemPlatform;
  url?: string;
}

export interface CreateProblemDTO {
  slug: string;
  title: string;
  source: SourceDTO;
  difficulty: ProblemDifficulty;
  topic?: string;
  pattern?: string;
  language: string;
  code: string;
  approach?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  lessons?: string;
  mistakes?: string;
  alternatives?: string;
  notes?: string;
  status?: ProblemStatus;
}
