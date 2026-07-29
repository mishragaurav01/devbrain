import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from '../domain/problem.enums';

export interface SourceResponseDTO {
  platform: ProblemPlatform;
  url?: string;
}

export interface GenerationInputResponseDTO {
  approach: string;
  lessons: string[];
  mistakes: string[];
  alternatives?: string[];
  notes?: string;
}

export interface GenerationOutputResponseDTO {
  githubReadme: string;
  linkedinPost: string;
  portfolioPage: string;
  revisionNotes: string;
  interviewQuestions: string[];
  imagePrompt: string;
  tags: string[];
}

export interface AIOutputResponseDTO {
  generationInput: GenerationInputResponseDTO;
  generationOutput: GenerationOutputResponseDTO;
  version: number;
  generatedAt: string; // serialized Date
}

export interface ProblemResponseDTO {
  id: string;
  userId: string;
  slug: string;
  title: string;
  source: SourceResponseDTO;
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
  aiOutput?: AIOutputResponseDTO;
  createdAt: string;
  updatedAt: string;
}
