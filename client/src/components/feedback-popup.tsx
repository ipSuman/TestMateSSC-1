import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getRandomPositiveEmoji } from "@/lib/test-logic";

interface FeedbackPopupProps {
  isCorrect: boolean;
  correctAnswer: string | number;
  onNext: () => void;
  show: boolean;
}

export function FeedbackPopup({ isCorrect, correctAnswer, onNext, show }: FeedbackPopupProps) {
  if (!show) return null;

  const emoji = isCorrect ? getRandomPositiveEmoji() : '❌';
  const title = isCorrect ? 'Correct!' : 'Wrong!';
  const message = isCorrect 
    ? 'Great job! 🎉' 
    : `The correct answer is ${correctAnswer}`;

  return (
    <div className="feedback-popup animate-in slide-in-from-bottom-4 duration-300">
      <Card className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="text-center">
          <div className="text-6xl mb-4">{emoji}</div>
          <h3 className={`text-2xl font-bold mb-2 ${isCorrect ? 'text-success' : 'text-destructive'}`}>
            {title}
          </h3>
          <p className="text-muted-foreground mb-4">{message}</p>
          <Button 
            onClick={onNext}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            data-testid="button-next-question"
          >
            Next Question
          </Button>
        </div>
      </Card>
    </div>
  );
}
