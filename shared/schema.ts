import { z } from "zod";

export const testTypes = [
  'square',
  'cube', 
  'reverseSquare',
  'reverseCube',
  'triplets',
  'alphabet',
  'letter'
] as const;

export type TestType = typeof testTypes[number];

export const testSessionSchema = z.object({
  id: z.string(),
  testType: z.enum(testTypes),
  currentQuestion: z.number().min(1).max(10),
  correctAnswers: z.number().min(0),
  wrongAnswers: z.number().min(0),
  usedQuestions: z.array(z.number()),
  startTime: z.number(),
  endTime: z.number().optional(),
  tripletsMode: z.enum(['simple', 'hardcore']).optional(),
});

export const questionSchema = z.object({
  id: z.string(),
  sessionId: z.string(),
  questionNumber: z.number(),
  questionText: z.string(),
  correctAnswer: z.union([z.number(), z.string()]),
  userAnswer: z.union([z.number(), z.string()]).optional(),
  isCorrect: z.boolean().optional(),
  answeredAt: z.number().optional(),
});

export const testResultSchema = z.object({
  sessionId: z.string(),
  testType: z.enum(testTypes),
  totalQuestions: z.number(),
  correctAnswers: z.number(),
  wrongAnswers: z.number(),
  percentage: z.number(),
  duration: z.number(),
  completedAt: z.number(),
});

export type TestSession = z.infer<typeof testSessionSchema>;
export type Question = z.infer<typeof questionSchema>;
export type TestResult = z.infer<typeof testResultSchema>;

export const createTestSessionSchema = testSessionSchema.pick({
  testType: true,
  tripletsMode: true,
});

export const submitAnswerSchema = z.object({
  sessionId: z.string(),
  questionNumber: z.number(),
  answer: z.union([z.number(), z.string()]),
});

export type CreateTestSession = z.infer<typeof createTestSessionSchema>;
export type SubmitAnswer = z.infer<typeof submitAnswerSchema>;
