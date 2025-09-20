import { TestSession, Question, TestResult, TestType } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createTestSession(testType: TestType, tripletsMode?: 'simple' | 'hardcore'): Promise<TestSession>;
  getTestSession(id: string): Promise<TestSession | undefined>;
  updateTestSession(session: TestSession): Promise<TestSession>;
  createQuestion(question: Question): Promise<Question>;
  getQuestion(sessionId: string, questionNumber: number): Promise<Question | undefined>;
  updateQuestion(question: Question): Promise<Question>;
  getSessionQuestions(sessionId: string): Promise<Question[]>;
  saveTestResult(result: TestResult): Promise<TestResult>;
  getTestResults(limit?: number): Promise<TestResult[]>;
}

export class MemStorage implements IStorage {
  private sessions: Map<string, TestSession> = new Map();
  private questions: Map<string, Question> = new Map();
  private results: Map<string, TestResult> = new Map();

  async createTestSession(testType: TestType, tripletsMode?: 'simple' | 'hardcore'): Promise<TestSession> {
    const id = randomUUID();
    const session: TestSession = {
      id,
      testType,
      currentQuestion: 1,
      correctAnswers: 0,
      wrongAnswers: 0,
      usedQuestions: [],
      startTime: Date.now(),
      tripletsMode,
    };
    
    this.sessions.set(id, session);
    return session;
  }

  async getTestSession(id: string): Promise<TestSession | undefined> {
    return this.sessions.get(id);
  }

  async updateTestSession(session: TestSession): Promise<TestSession> {
    this.sessions.set(session.id, session);
    return session;
  }

  async createQuestion(question: Question): Promise<Question> {
    const key = `${question.sessionId}-${question.questionNumber}`;
    this.questions.set(key, question);
    return question;
  }

  async getQuestion(sessionId: string, questionNumber: number): Promise<Question | undefined> {
    const key = `${sessionId}-${questionNumber}`;
    return this.questions.get(key);
  }

  async updateQuestion(question: Question): Promise<Question> {
    const key = `${question.sessionId}-${question.questionNumber}`;
    this.questions.set(key, question);
    return question;
  }

  async getSessionQuestions(sessionId: string): Promise<Question[]> {
    return Array.from(this.questions.values()).filter(q => q.sessionId === sessionId);
  }

  async saveTestResult(result: TestResult): Promise<TestResult> {
    this.results.set(result.sessionId, result);
    return result;
  }

  async getTestResults(limit = 10): Promise<TestResult[]> {
    return Array.from(this.results.values())
      .sort((a, b) => b.completedAt - a.completedAt)
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
