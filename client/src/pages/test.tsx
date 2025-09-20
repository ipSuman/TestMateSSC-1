import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { TestInterface } from "@/components/test-interface";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { TestType, TestSession, Question } from "@shared/schema";

interface TestPageProps {
  params: { testType: TestType };
}

export default function TestPage({ params }: TestPageProps) {
  const [, setLocation] = useLocation();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [feedback, setFeedback] = useState({
    show: false,
    isCorrect: false,
    correctAnswer: '' as string | number
  });
  const [showModeSelection, setShowModeSelection] = useState(false);

  // Start test session
  const startTestMutation = useMutation({
    mutationFn: async ({ testType, tripletsMode }: { testType: TestType; tripletsMode?: 'simple' | 'hardcore' }) => {
      const response = await apiRequest('POST', '/api/test/start', { testType, tripletsMode });
      return response.json() as Promise<TestSession>;
    },
    onSuccess: (session) => {
      setSessionId(session.id);
      if (session.testType === 'triplets' && !session.tripletsMode) {
        setShowModeSelection(true);
      } else {
        generateQuestionMutation.mutate(session.id);
      }
    }
  });

  // Get test session
  const { data: session } = useQuery<TestSession>({
    queryKey: ['/api/test/session', sessionId],
    enabled: !!sessionId && !showModeSelection,
  });

  // Generate question
  const generateQuestionMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      const response = await apiRequest('POST', `/api/test/${sessionId}/question`);
      return response.json() as Promise<Question>;
    },
    onSuccess: (question) => {
      setCurrentQuestion(question);
      setFeedback({ show: false, isCorrect: false, correctAnswer: '' });
    }
  });

  // Submit answer
  const submitAnswerMutation = useMutation({
    mutationFn: async ({ sessionId, questionNumber, answer }: { sessionId: string; questionNumber: number; answer: string | number }) => {
      const response = await apiRequest('POST', '/api/test/answer', { sessionId, questionNumber, answer });
      return response.json() as Promise<{ isCorrect: boolean; correctAnswer: string | number; session: TestSession }>;
    },
    onSuccess: (result) => {
      setFeedback({
        show: true,
        isCorrect: result.isCorrect,
        correctAnswer: result.correctAnswer
      });
      
      // Invalidate session query to get updated data
      queryClient.invalidateQueries({ queryKey: ['/api/test/session', sessionId] });
      
      // Auto-advance after 2 seconds
      setTimeout(() => {
        handleNextQuestion(result.session);
      }, 2000);
    }
  });

  // Initialize test on mount
  useEffect(() => {
    if (params.testType && !sessionId) {
      startTestMutation.mutate({ testType: params.testType });
    }
  }, [params.testType]);

  const handleModeSelect = (mode: 'simple' | 'hardcore') => {
    setShowModeSelection(false);
    startTestMutation.mutate({ testType: params.testType, tripletsMode: mode });
  };

  const handleAnswer = (answer: string | number) => {
    if (sessionId && currentQuestion) {
      submitAnswerMutation.mutate({
        sessionId,
        questionNumber: currentQuestion.questionNumber,
        answer
      });
    }
  };

  const handleNextQuestion = (updatedSession: TestSession) => {
    if (updatedSession.currentQuestion > 10) {
      // Test completed, go to results
      setLocation(`/results/${sessionId}`);
    } else {
      // Generate next question
      generateQuestionMutation.mutate(sessionId!);
    }
  };

  const handleBack = () => {
    setLocation('/');
  };

  // Show loading state
  if (startTestMutation.isPending || (!session && !showModeSelection) || (!currentQuestion && !showModeSelection)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20 flex items-center justify-center">
        <Card className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-foreground font-medium">Preparing your test...</p>
        </Card>
      </div>
    );
  }

  // Show mode selection for triplets
  if (showModeSelection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20 flex items-center justify-center">
        <Card className="bg-card border border-border rounded-lg p-8 max-w-md w-full mx-4">
          <h3 className="text-lg font-semibold text-foreground mb-4 text-center">Choose Difficulty Mode</h3>
          <div className="grid grid-cols-1 gap-4">
            <Button
              onClick={() => handleModeSelect('simple')}
              variant="secondary"
              className="p-4 text-left"
              data-testid="button-mode-simple"
            >
              <div className="font-semibold">Simple Mode</div>
              <div className="text-sm text-muted-foreground">Last number missing</div>
            </Button>
            <Button
              onClick={() => handleModeSelect('hardcore')}
              variant="secondary"
              className="p-4 text-left"
              data-testid="button-mode-hardcore"
            >
              <div className="font-semibold">Hardcore Mode</div>
              <div className="text-sm text-muted-foreground">Any number missing</div>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20">
      <TestInterface
        session={session}
        question={currentQuestion}
        onAnswer={handleAnswer}
        onBack={handleBack}
        feedback={feedback}
        onNextQuestion={() => {
          setFeedback({ show: false, isCorrect: false, correctAnswer: '' });
          // The actual next question logic is handled in handleNextQuestion
        }}
      />
    </div>
  );
}
