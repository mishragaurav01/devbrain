import { z } from 'zod';
import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from '../domain/problem.enums';
import { PROBLEM_CONSTANTS } from '../domain/problem.constants';

const sourceSchema = z.object({
  platform: z.nativeEnum(ProblemPlatform),
  url: z.string().url().max(PROBLEM_CONSTANTS.URL_MAX_LENGTH).optional().or(z.literal('')),
});

const generationInputSchema = z.object({
  approach: z.string().min(1),
  lessons: z.array(z.string()),
  mistakes: z.array(z.string()),
  alternatives: z.array(z.string()).optional(),
  notes: z.string().optional(),
});

const generationOutputSchema = z.object({
  githubReadme: z.string().min(1),
  linkedinPost: z.string().min(1),
  portfolioPage: z.string().min(1),
  revisionNotes: z.string().min(1),
  interviewQuestions: z.array(z.string()),
  imagePrompt: z.string().min(1),
  tags: z.array(z.string()),
});

const aiOutputSchema = z.object({
  generationInput: generationInputSchema,
  generationOutput: generationOutputSchema,
  version: z.number().int().positive().default(1),
  generatedAt: z.coerce.date().default(() => new Date()),
});

export const createProblemSchema = z.object({
  slug: z.string().min(1).max(PROBLEM_CONSTANTS.TITLE_MAX_LENGTH).trim(),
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

export const updateProblemSchema = createProblemSchema.omit({ slug: true }).partial().extend({
  aiOutput: aiOutputSchema.optional(),
});
