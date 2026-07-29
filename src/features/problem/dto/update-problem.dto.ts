import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from '../domain/problem.enums';

export interface UpdateSourceDTO {
  platform?: ProblemPlatform;
  url?: string;
}

export interface UpdateProblemDTO {
  title?: string;
  source?: UpdateSourceDTO;
  difficulty?: ProblemDifficulty;
  topic?: string;
  pattern?: string;
  language?: string;
  code?: string;
  approach?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  lessons?: string;
  mistakes?: string;
  alternatives?: string;
  notes?: string;
  status?: ProblemStatus;
}
