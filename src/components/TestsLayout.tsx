import { useState } from 'react';
import { TestInvitation } from './tests/TestInvitation';
import { TestInstructions } from './tests/TestInstructions';
import { ActiveTestInterface } from './tests/ActiveTestInterface';
import { TestSubmission } from './tests/TestSubmission';
import { TestResults } from './tests/TestResults';
import { TestRetake } from './tests/TestRetake';
import { TestEmpty } from './tests/TestEmpty';
import { TestError } from './tests/TestError';

export type TestState = 
  | 'invitation' 
  | 'instructions' 
  | 'active' 
  | 'paused'
  | 'submission' 
  | 'results' 
  | 'retake' 
  | 'empty' 
  | 'error';

export interface TestData {
  id: string;
  title: string;
  duration: number; // in minutes
  totalQuestions: number;
  attemptsAllowed: number;
  attemptsUsed: number;
  scheduledAt: Date;
  status: 'scheduled' | 'in-progress' | 'completed' | 'expired';
  isProctoringEnabled: boolean;
  isRetakeAllowed: boolean;
  lastScore?: number;
  passed?: boolean;
}

interface TestsLayoutProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function TestsLayout({ onNavigateToProfile, onLogout }: TestsLayoutProps) {
  const [currentState, setCurrentState] = useState<TestState>('invitation');
  const [testData] = useState<TestData>({
    id: '1',
    title: 'General Aptitude Test',
    duration: 60,
    totalQuestions: 20,
    attemptsAllowed: 2,
    attemptsUsed: 0,
    scheduledAt: new Date(Date.now() - 60000), // Started 1 minute ago (test is now available)
    status: 'scheduled',
    isProctoringEnabled: true,
    isRetakeAllowed: true
  });

  const handleStartTest = () => {
    setCurrentState('instructions');
  };

  const handleBeginTest = () => {
    setCurrentState('active');
  };

  const handleSubmitTest = () => {
    setCurrentState('submission');
  };

  const handleViewResults = () => {
    setCurrentState('results');
  };

  const handleRetakeTest = () => {
    setCurrentState('retake');
  };

  const handleBack = () => {
    setCurrentState('invitation');
  };

  const handleError = () => {
    setCurrentState('error');
  };

  const renderCurrentState = () => {
    switch (currentState) {
      case 'invitation':
        return (
          <TestInvitation
            testData={testData}
            onStartTest={handleStartTest}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      case 'instructions':
        return (
          <TestInstructions
            testData={testData}
            onBeginTest={handleBeginTest}
            onBack={handleBack}
          />
        );
      case 'active':
        return (
          <ActiveTestInterface
            testData={testData}
            onSubmitTest={handleSubmitTest}
            onError={handleError}
          />
        );
      case 'submission':
        return (
          <TestSubmission
            testData={testData}
            onViewResults={handleViewResults}
            onNavigateToProfile={onNavigateToProfile}
          />
        );
      case 'results':
        return (
          <TestResults
            testData={{
              ...testData,
              lastScore: 78,
              passed: true,
              attemptsUsed: 1
            }}
            onRetakeTest={handleRetakeTest}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      case 'retake':
        return (
          <TestRetake
            testData={{
              ...testData,
              attemptsUsed: 1
            }}
            onStartRetake={handleBeginTest}
            onBack={handleBack}
          />
        );
      case 'empty':
        return (
          <TestEmpty
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      case 'error':
        return (
          <TestError
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      default:
        return (
          <TestInvitation
            testData={testData}
            onStartTest={handleStartTest}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentState()}
    </div>
  );
}