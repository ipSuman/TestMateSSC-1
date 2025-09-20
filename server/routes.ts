import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createTestSessionSchema, submitAnswerSchema, testTypes } from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create a new test session
  app.post("/api/test/start", async (req, res) => {
    try {
      const { testType, tripletsMode } = createTestSessionSchema.parse(req.body);
      const session = await storage.createTestSession(testType, tripletsMode);
      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Get test session
  app.get("/api/test/session/:id", async (req, res) => {
    try {
      const session = await storage.getTestSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to get session" });
    }
  });

  // Generate next question
  app.post("/api/test/:sessionId/question", async (req, res) => {
    try {
      const session = await storage.getTestSession(req.params.sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      const questionData = generateQuestion(session);
      const question = await storage.createQuestion({
        id: randomUUID(),
        sessionId: session.id,
        questionNumber: session.currentQuestion,
        ...questionData,
      });

      res.json(question);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate question" });
    }
  });

  // Submit answer
  app.post("/api/test/answer", async (req, res) => {
    try {
      const { sessionId, questionNumber, answer } = submitAnswerSchema.parse(req.body);
      
      const session = await storage.getTestSession(sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      const question = await storage.getQuestion(sessionId, questionNumber);
      if (!question) {
        return res.status(404).json({ error: "Question not found" });
      }

      const isCorrect = checkAnswer(question.correctAnswer, answer);
      
      // Update question with user answer
      question.userAnswer = answer;
      question.isCorrect = isCorrect;
      question.answeredAt = Date.now();
      await storage.updateQuestion(question);

      // Update session stats
      if (isCorrect) {
        session.correctAnswers++;
      } else {
        session.wrongAnswers++;
      }

      // Move to next question or end test
      if (session.currentQuestion >= 10) {
        session.endTime = Date.now();
        
        // Save test result
        const result = {
          sessionId: session.id,
          testType: session.testType,
          totalQuestions: 10,
          correctAnswers: session.correctAnswers,
          wrongAnswers: session.wrongAnswers,
          percentage: Math.round((session.correctAnswers / 10) * 100),
          duration: session.endTime - session.startTime,
          completedAt: session.endTime,
        };
        await storage.saveTestResult(result);
      } else {
        session.currentQuestion++;
      }

      await storage.updateTestSession(session);

      res.json({
        isCorrect,
        correctAnswer: question.correctAnswer,
        session,
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Get test results
  app.get("/api/test/:sessionId/results", async (req, res) => {
    try {
      const session = await storage.getTestSession(req.params.sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      const questions = await storage.getSessionQuestions(session.id);
      const result = {
        session,
        questions,
        percentage: Math.round((session.correctAnswers / 10) * 100),
        duration: session.endTime ? session.endTime - session.startTime : 0,
      };

      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to get results" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateQuestion(session: any) {
  const { testType, usedQuestions, tripletsMode } = session;
  
  switch (testType) {
    case 'square': {
      const num = getRandomUnused(14, 30, usedQuestions);
      session.usedQuestions.push(num);
      return {
        questionText: `${num}² = ?`,
        correctAnswer: num * num,
      };
    }
    
    case 'cube': {
      const num = getRandomUnused(11, 20, usedQuestions);
      session.usedQuestions.push(num);
      return {
        questionText: `${num}³ = ?`,
        correctAnswer: num * num * num,
      };
    }
    
    case 'reverseSquare': {
      const num = getRandomUnused(15, 200, usedQuestions);
      session.usedQuestions.push(num);
      return {
        questionText: `√${num * num} = ?`,
        correctAnswer: num,
      };
    }
    
    case 'reverseCube': {
      const num = getRandomUnused(5, 110, usedQuestions);
      session.usedQuestions.push(num);
      return {
        questionText: `∛${num * num * num} = ?`,
        correctAnswer: num,
      };
    }
    
    case 'triplets': {
      const triplets = [
        [3, 4, 5], [5, 12, 13], [7, 24, 25], [8, 15, 17],
        [9, 40, 41], [11, 60, 61], [12, 35, 37], [20, 21, 29],
        [13, 84, 85], [16, 63, 65], [20, 99, 101], [15, 112, 113],
        [28, 45, 53], [33, 50, 65], [39, 80, 89], [36, 77, 85],
        [48, 55, 73], [65, 72, 97]
      ];
      
      const index = getRandomUnused(0, triplets.length - 1, usedQuestions);
      session.usedQuestions.push(index);
      const triplet = triplets[index];
      
      if (tripletsMode === 'simple') {
        return {
          questionText: `${triplet[0]}, ${triplet[1]}, ?`,
          correctAnswer: triplet[2],
        };
      } else {
        const hiddenIndex = Math.floor(Math.random() * 3);
        const questionParts = triplet.map((val, idx) => idx === hiddenIndex ? '?' : val);
        return {
          questionText: questionParts.join(', '),
          correctAnswer: triplet[hiddenIndex],
        };
      }
    }
    
    case 'alphabet': {
      const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
      const index = getRandomUnused(0, 25, usedQuestions);
      session.usedQuestions.push(index);
      return {
        questionText: `Position of ${alphabet[index]} = ?`,
        correctAnswer: index + 1,
      };
    }
    
    case 'letter': {
      const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
      const position = getRandomUnused(1, 26, usedQuestions);
      session.usedQuestions.push(position);
      return {
        questionText: `Letter at position ${position} = ?`,
        correctAnswer: alphabet[position - 1],
      };
    }
    
    default:
      throw new Error('Invalid test type');
  }
}

function getRandomUnused(min: number, max: number, used: number[]): number {
  let num;
  do {
    num = Math.floor(Math.random() * (max - min + 1)) + min;
  } while (used.includes(num));
  return num;
}

function checkAnswer(correct: number | string, answer: number | string): boolean {
  if (typeof correct === 'string') {
    return correct.toUpperCase() === String(answer).toUpperCase();
  }
  return correct === Number(answer);
}
