import { Card } from "@/components/ui/card";
import { testConfigs } from "@/lib/test-logic";
import { TestType } from "@shared/schema";

interface TestCardProps {
  testType: TestType;
  onClick: () => void;
}

export function TestCard({ testType, onClick }: TestCardProps) {
  const config = testConfigs[testType];

  return (
    <Card 
      className="test-card bg-card border border-border rounded-lg p-6 cursor-pointer group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
      onClick={onClick}
      data-testid={`card-test-${testType}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${config.color} rounded-lg flex items-center justify-center`}>
          <i className={`${config.icon} text-white text-xl`}></i>
        </div>
        <div className={`text-xs ${config.badgeColor} px-2 py-1 rounded-full`}>
          10 Questions
        </div>
      </div>
      <h3 className="text-xl font-semibold text-card-foreground mb-2">{config.title}</h3>
      <p className="text-muted-foreground mb-4">{config.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Example: {config.example}</span>
        <i className="fas fa-arrow-right text-muted-foreground group-hover:text-primary transition-colors"></i>
      </div>
    </Card>
  );
}
