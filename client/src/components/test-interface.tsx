import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FeedbackPopup } from "./feedback-popup";
import { testConfigs, formatTime } from "@/lib/test-logic";
import { TestSession, Question } from "@shared/schema";

interface TestInterfaceProps {
  session: TestSession;
  question: Question;
  onAnswer: (answer: string | number) => void;
  onBack: () => void;
  feedback: {
    show: boolean;
    isCorrect: boolean;
    correctAnswer: string | number;
  };
  onNextQuestion: () => void;
}

export function TestInterface({ 
  session, 
  question, 
  onAnswer, 
  onBack, 
  feedback,
  onNextQuestion 
}: TestInterfaceProps) {
  const [answer, setAnswer] = useState("");
  const [elapsed, setElapsed] = useState(0);

  const config = testConfigs[session.testType];
  const progress = ((session.currentQuestion - 1) / 10) * 100;

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now() - session.startTime);
    }, 1000);

    return () => clearInterval(interval);
  }, [session.startTime]);

  useEffect(() => {
    setAnswer("");
  }, [question.questionNumber]);

  const handleSubmit = () => {
    if (!answer.trim()) return;
    
    const submitValue = session.testType === 'letter' ? answer : Number(answer);
    onAnswer(submitValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Test Header */}
      <Card className="bg-card border border-border rounded-lg p-6 mb-6 animate-in slide-in-from-top-4 duration-300">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
              data-testid="button-back"
            >
              <i className="fas fa-arrow-left"></i>
              <span>Back</span>
            </Button>
            <div className="w-px h-6 bg-border"></div>
            <h2 className="text-2xl font-bold text-foreground">{config.title}</h2>
          </div>
          
          {/* Score Display */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-success"></i>
              <span className="font-medium text-success" data-testid="text-correct-score">{session.correctAnswers}</span>
              <span className="text-muted-foreground">Right</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-times-circle text-destructive"></i>
              <span className="font-medium text-destructive" data-testid="text-wrong-score">{session.wrongAnswers}</span>
              <span className="text-muted-foreground">Wrong</span>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-secondary rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-in-out" 
            style={{ width: `${progress}%` }}
            data-testid="progress-bar"
          />
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-muted-foreground">
            Question <span data-testid="text-current-question">{session.currentQuestion}</span> of 10
          </span>
          <span className="text-sm text-muted-foreground">
            Time: <span data-testid="text-elapsed-time">{formatTime(elapsed)}</span>
          </span>
        </div>
      </Card>

      {/* Question Card */}
      <Card className="bg-card border border-border rounded-lg p-8 mb-6 animate-in slide-in-from-bottom-4 duration-300">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-foreground mb-4" data-testid="text-question">
            {question.questionText}
          </h3>
          <div className="text-lg text-muted-foreground">
            {config.description}
          </div>
        </div>
        
        {/* Answer Input */}
        <div className="max-w-md mx-auto">
          <div className="relative">
            <Input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-4 py-4 text-center text-2xl font-semibold bg-background border-2 border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Your answer..."
              disabled={feedback.show}
              data-testid="input-answer"
            />
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
              <Button 
                onClick={handleSubmit}
                disabled={!answer.trim() || feedback.show}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-submit"
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Feedback Section */}
      <FeedbackPopup
        show={feedback.show}
        isCorrect={feedback.isCorrect}
        correctAnswer={feedback.correctAnswer}
        onNext={onNextQuestion}
      />
    </div>
  );
}
