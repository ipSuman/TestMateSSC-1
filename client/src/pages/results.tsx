import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { testConfigs, getPerformanceMessage, formatTime } from "@/lib/test-logic";

interface ResultsPageProps {
  params: { sessionId: string };
}

export default function ResultsPage({ params }: ResultsPageProps) {
  const [, setLocation] = useLocation();

  const { data: results, isLoading } = useQuery<{
    session: { testType: string; correctAnswers: number; wrongAnswers: number; [key: string]: any };
    questions: any[];
    percentage: number;
    duration: number;
  }>({
    queryKey: ['/api/test', params.sessionId, 'results'],
    enabled: !!params.sessionId,
  });

  if (isLoading || !results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20 flex items-center justify-center">
        <Card className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-foreground font-medium">Loading results...</p>
        </Card>
      </div>
    );
  }

  const { session, percentage, duration } = results;
  const config = testConfigs[session.testType as keyof typeof testConfigs];
  const performance = getPerformanceMessage(percentage);

  const handleRetakeTest = () => {
    setLocation(`/test/${session.testType}`);
  };

  const handleChooseAnother = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center animate-in slide-in-from-bottom-4 duration-500">
          <Card className="bg-card border border-border rounded-lg p-8 mb-6">
            <div className="text-6xl mb-4" data-testid="text-results-emoji">{performance.emoji}</div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Test Complete!</h2>
            <p className="text-lg text-muted-foreground mb-8" data-testid="text-test-title">
              {config.title} Results
            </p>
            
            {/* Results Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-success" data-testid="text-final-correct">
                  {session.correctAnswers}
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-destructive" data-testid="text-final-wrong">
                  {session.wrongAnswers}
                </div>
                <div className="text-sm text-muted-foreground">Wrong</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary" data-testid="text-final-percentage">
                  {percentage}%
                </div>
                <div className="text-sm text-muted-foreground">Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground" data-testid="text-final-time">
                  {formatTime(duration)}
                </div>
                <div className="text-sm text-muted-foreground">Time</div>
              </div>
            </div>
            
            {/* Performance Message */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 mb-8">
              <p className="text-lg font-medium text-foreground" data-testid="text-performance-message">
                {performance.message}
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleRetakeTest}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-retake-test"
              >
                <i className="fas fa-redo mr-2"></i>
                Retake Test
              </Button>
              <Button
                onClick={handleChooseAnother}
                variant="secondary"
                className="bg-secondary hover:bg-accent text-foreground"
                data-testid="button-choose-another"
              >
                <i className="fas fa-list mr-2"></i>
                Choose Another Test
              </Button>
            </div>
          </Card>
          
          {/* Performance Tips */}
          <Card className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">💡 Tips for Improvement</h3>
            <div className="text-left space-y-2 text-muted-foreground">
              <p>• Practice mental math regularly to improve calculation speed</p>
              <p>• Use memory techniques like visual associations for better recall</p>
              <p>• Review your mistakes to identify patterns and weak areas</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
