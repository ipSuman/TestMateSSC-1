import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TestCard } from "@/components/test-card";
import { useTheme } from "@/components/theme-provider";
import { testConfigs, getRandomTestType } from "@/lib/test-logic";
import { TestType } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const handleTestSelect = (testType: TestType) => {
    setLocation(`/test/${testType}`);
  };

  const handleRandomTest = () => {
    const randomType = getRandomTestType();
    setLocation(`/test/${randomType}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center">
                <i className="fas fa-calculator text-primary-foreground text-lg"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Math Test Suite</h1>
                <p className="text-sm text-muted-foreground">Interactive Learning Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-secondary hover:bg-accent"
                data-testid="button-theme-toggle"
              >
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} text-muted-foreground`}></i>
              </Button>
              <div className="hidden md:flex items-center space-x-2 bg-secondary/50 rounded-lg px-3 py-2">
                <i className="fas fa-trophy text-yellow-500"></i>
                <span className="text-sm font-medium">Score: 0</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12 animate-in slide-in-from-top-4 duration-500">
          <h2 className="text-4xl font-bold text-foreground mb-4">Choose Your Test</h2>
          <p className="text-lg text-muted-foreground mb-8">Master mathematics with interactive practice tests</p>
          
          {/* Random Test Button */}
          <Button
            onClick={handleRandomTest}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 hover:shadow-lg"
            data-testid="button-random-test"
          >
            <i className="fas fa-dice"></i>
            <span>Surprise Me!</span>
          </Button>
        </div>

        {/* Test Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {(Object.keys(testConfigs) as TestType[]).map((testType, index) => (
            <div 
              key={testType}
              className="animate-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <TestCard
                testType={testType}
                onClick={() => handleTestSelect(testType)}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
