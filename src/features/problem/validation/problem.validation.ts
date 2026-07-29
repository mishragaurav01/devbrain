import { z } from 'zod';
import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from '../domain/problem.enums';
import { PROBLEM_CONSTANTS } from '../domain/problem.constants';

const sourceSchema = z.object({
  platform: z.nativeEnum(ProblemPlatform),
  url: z.string().url().max(PROBLEM_CONSTANTS.URL_MAX_LENGTH).optional().or(z.literal('')),
});

const aiOutputsSchema = z.object({
  githubReadme: z.string().optional(),
  linkedinPost: z.string().optional(),
  portfolioPage: z.string().optional(),
  revisionNotes: z.string().optional(),
  interviewQuestions: z.array(z.string()).optional(),
  imagePrompt: z.string().optional(),
  tags: z.array(z.string()).optional(),
  version: z.number().int().positive().default(1),
  generatedAt: z.coerce.date().default(() => new Date()),
});

export const createProblemSchema = z.object({
  title: z.string().min(1).max(PROBLEM_CONSTANTS.TITLE_MAX_LENGTH).trim(),
  source: sourceSchema,
  difficulty: z.nativeEnum(ProblemDifficulty),
  topic: z.string().max(PROBLEM_CONSTANTS.TOPIC_MAX_LENGTH).trim().optional(),
  pattern: z.string().max(PROBLEM_CONSTANTS.PATTERN_MAX_LENGTH).trim().optional(),
  language: z.string().min(1).trim(),
  code: z.string().min(1).max(PROBLEM_CONSTANTS.CODE_MAX_LENGTH),
  approach: z.string().max(PROBLEM_CONSTANTS.APPROACH_MAX_LENGTH).trim().optional(),
  timeComplexity: z.string().max(PROBLEM_CONSTANTS.COMPLEXITY_MAX_LENGTH).trim().optional(),
  spaceComplexity: z.string().max(PROBLEM_CONSTANTS.COMPLEXITY_MAX_LENGTH).trim().optional(),
  lessons: z.string().max(PROBLEM_CONSTANTS.LESSONS_MAX_LENGTH).trim().optional(),
  mistakes: z.string().max(PROBLEM_CONSTANTS.MISTAKES_MAX_LENGTH).trim().optional(),
  alternatives: z.string().max(PROBLEM_CONSTANTS.ALTERNATIVES_MAX_LENGTH).trim().optional(),
  notes: z.string().max(PROBLEM_CONSTANTS.NOTES_MAX_LENGTH).trim().optional(),
  status: z.nativeEnum(ProblemStatus).default(ProblemStatus.ACTIVE),
});

export const updateProblemSchema = createProblemSchema.partial().extend({
  aiOutputs: aiOutputsSchema.optional(),
});
