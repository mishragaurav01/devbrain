import { Schema, model, models, Document } from 'mongoose';
import { Problem, Source, GenerationInput, GenerationOutput, AIOutput } from './problem.types';
import { ProblemDifficulty, ProblemStatus, ProblemPlatform } from './problem.enums';
import { PROBLEM_CONSTANTS } from './problem.constants';

export interface ProblemDocument extends Omit<Problem, 'id'>, Document {
  id: string;
}

const sourceSchema = new Schema<Source>(
  {
    platform: { type: String, enum: Object.values(ProblemPlatform), required: true, trim: true },
    url: { type: String, trim: true, maxlength: PROBLEM_CONSTANTS.URL_MAX_LENGTH },
  },
  { _id: false, strict: true }
);

const generationInputSchema = new Schema<GenerationInput>(
  {
    approach: { type: String, required: true, trim: true },
    lessons: [{ type: String, trim: true }],
    mistakes: [{ type: String, trim: true }],
    alternatives: [{ type: String, trim: true }],
    notes: { type: String, trim: true },
  },
  { _id: false, strict: true, minimize: false }
);

const generationOutputSchema = new Schema<GenerationOutput>(
  {
    githubReadme: { type: String, required: true, trim: true },
    linkedinPost: { type: String, required: true, trim: true },
    portfolioPage: { type: String, required: true, trim: true },
    revisionNotes: { type: String, required: true, trim: true },
    interviewQuestions: [{ type: String, trim: true }],
    imagePrompt: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
  },
  { _id: false, strict: true, minimize: false }
);

const aiOutputSchema = new Schema<AIOutput>(
  {
    generationInput: { type: generationInputSchema, required: true },
    generationOutput: { type: generationOutputSchema, required: true },
    version: { type: Number, required: true, default: 1 },
    generatedAt: { type: Date, required: true, default: Date.now },
  },
  { _id: false, strict: true }
);

const problemSchema = new Schema<ProblemDocument>(
  {
    userId: { type: String, required: true, index: true },
    slug: { type: String, required: true, trim: true, immutable: true },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: PROBLEM_CONSTANTS.TITLE_MAX_LENGTH,
    },
    source: { type: sourceSchema, required: true },
    difficulty: {
      type: String,
      enum: Object.values(ProblemDifficulty),
      required: true,
      index: true,
    },
    topic: { type: String, trim: true, index: true, maxlength: PROBLEM_CONSTANTS.TOPIC_MAX_LENGTH },
    pattern: { type: String, trim: true, maxlength: PROBLEM_CONSTANTS.PATTERN_MAX_LENGTH },
    language: { type: String, required: true, trim: true },
    code: {
      type: String,
      required: true,
      trim: true,
      maxlength: PROBLEM_CONSTANTS.CODE_MAX_LENGTH,
    },
    approach: { type: String, trim: true, maxlength: PROBLEM_CONSTANTS.APPROACH_MAX_LENGTH },
    timeComplexity: {
      type: String,
      trim: true,
      maxlength: PROBLEM_CONSTANTS.COMPLEXITY_MAX_LENGTH,
    },
    spaceComplexity: {
      type: String,
      trim: true,
      maxlength: PROBLEM_CONSTANTS.COMPLEXITY_MAX_LENGTH,
    },
    lessons: { type: String, trim: true, maxlength: PROBLEM_CONSTANTS.LESSONS_MAX_LENGTH },
    mistakes: { type: String, trim: true, maxlength: PROBLEM_CONSTANTS.MISTAKES_MAX_LENGTH },
    alternatives: {
      type: String,
      trim: true,
      maxlength: PROBLEM_CONSTANTS.ALTERNATIVES_MAX_LENGTH,
    },
    notes: { type: String, trim: true, maxlength: PROBLEM_CONSTANTS.NOTES_MAX_LENGTH },
    status: {
      type: String,
      enum: Object.values(ProblemStatus),
      default: ProblemStatus.ACTIVE,
      required: true,
      index: true,
    },
    aiOutput: { type: aiOutputSchema, required: false },
  },
  {
    timestamps: true,
    strict: true,
    minimize: false,
    toJSON: {
      virtuals: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transform: (_, ret: any) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
      },
    },
    toObject: { virtuals: true },
  }
);

// Compound Indexes for uniqueness and access patterns
problemSchema.index({ userId: 1, slug: 1 }, { unique: true });
problemSchema.index({ userId: 1, status: 1 });
problemSchema.index({ userId: 1, topic: 1 });
problemSchema.index({ userId: 1, difficulty: 1 });
problemSchema.index({ userId: 1, createdAt: -1 });

export const ProblemModel = models.Problem || model<ProblemDocument>('Problem', problemSchema);
