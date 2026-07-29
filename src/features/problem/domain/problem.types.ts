import { BaseEntity, PaginationOptions, SortDirection } from '@/types';
import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from './problem.enums';

export interface Source {
  platform: ProblemPlatform;
  url?: string;
}

export interface AIOutputs {
  githubReadme?: string;
  linkedinPost?: string;
  portfolioPage?: string;
  revisionNotes?: string;
  interviewQuestions?: string[];
  imagePrompt?: string;
  tags?: string[];
  version: number;
  generatedAt: Date;
}

export interface Problem extends BaseEntity {
  userId: string;
  title: string;
  source: Source;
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
  status: ProblemStatus;
  aiOutputs?: AIOutputs;
}

// Interface strictly for creating a new Problem
export type CreateProblemInput = Omit<Problem, keyof BaseEntity | 'aiOutputs' | 'userId'>;

// Interface strictly for updating
export type UpdateProblemInput = Partial<Omit<Problem, keyof BaseEntity | 'userId'>>;

export interface ProblemSearchOptions extends PaginationOptions {
  userId: string;
  query?: string;
  difficulty?: ProblemDifficulty;
  topic?: string;
  status?: ProblemStatus;
  platform?: ProblemPlatform;
  sortBy?: 'createdAt' | 'difficulty' | 'title';
  sortDir?: SortDirection;
}
