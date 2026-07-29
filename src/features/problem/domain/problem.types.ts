import { BaseEntity } from '@/types';
import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from './problem.enums';

export interface Source {
  platform: ProblemPlatform;
  url?: string;
}

export interface GenerationInput {
  approach: string;
  lessons: string[];
  mistakes: string[];
  alternatives?: string[];
  notes?: string;
}

export interface GenerationOutput {
  githubReadme: string;
  linkedinPost: string;
  portfolioPage: string;
  revisionNotes: string;
  interviewQuestions: string[];
  imagePrompt: string;
  tags: string[];
}

export interface AIOutput {
  generationInput: GenerationInput;
  generationOutput: GenerationOutput;
  version: number;
  generatedAt: Date;
}

export interface Problem extends BaseEntity {
  userId: string;
  slug: string;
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
  aiOutput?: AIOutput;
}

// Interface strictly for creating a new Problem
export type CreateProblemInput = Omit<Problem, keyof BaseEntity | 'aiOutput' | 'userId'>;

// Interface strictly for updating
export type UpdateProblemInput = Partial<Omit<Problem, keyof BaseEntity | 'userId' | 'slug'>>;
