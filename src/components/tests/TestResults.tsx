import { CheckCircle, XCircle, RefreshCw, Award, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';
import { TestData } from '../TestsLayout';

interface TestResultsProps {
  testData: TestData & {
    lastScore?: number;
    passed?: boolean;
  };
  onRetakeTest: () => void;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function TestResults({ testData, onRetakeTest, onNavigateToProfile, onLogout }: TestResultsProps) {
  const canRetake = testData.isRetakeAllowed && testData.attemptsUsed < testData.attemptsAllowed;
  const remainingAttempts = testData.attemptsAllowed - testData.attemptsUsed;
  const scorePercentage = testData.lastScore || 0;
  const passedTest = testData.passed || false;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl">TestPortal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onNavigateToProfile}>
                Profile
              </Button>
              <Button variant="ghost" onClick={onLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="text-center space-y-2">
            <h2>Test Results</h2>
            <p className="text-muted-foreground">
              Here's how you performed on your aptitude test.
            </p>
          </div>

          {/* Results Overview */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4">
                {passedTest ? (
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-success" />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
                    <XCircle className="h-8 w-8 text-destructive" />
                  </div>
                )}
              </div>
              <CardTitle className="flex items-center justify-center space-x-2">
                <span>{testData.title}</span>
                <Badge variant={passedTest ? 'default' : 'destructive'} className={
                  passedTest ? 'bg-success hover:bg-success/90' : ''
                }>
                  {passedTest ? 'Passed ✅' : 'Failed ❌'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Score Display */}
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-primary">
                  {scorePercentage}%
                </div>
                <Progress value={scorePercentage} className="w-full h-3" />
                <p className="text-sm text-muted-foreground">
                  Your overall score on this assessment
                </p>
              </div>

              {/* Test Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Clock className="h-5 w-5 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Completed</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date().toLocaleDateString()}
                  </p>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Award className="h-5 w-5 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Attempt</p>
                  <p className="text-xs text-muted-foreground">
                    {testData.attemptsUsed} of {testData.attemptsAllowed}
                  </p>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <TrendingUp className="h-5 w-5 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Questions</p>
                  <p className="text-xs text-muted-foreground">
                    {testData.totalQuestions} total
                  </p>
                </div>
              </div>

              {/* Performance Breakdown */}
              <div className="space-y-4">
                <h4 className="font-medium">Performance Breakdown</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Logical Reasoning</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={85} className="w-20 h-2" />
                      <span className="text-sm font-medium">85%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Quantitative Analysis</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={72} className="w-20 h-2" />
                      <span className="text-sm font-medium">72%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Verbal Comprehension</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={90} className="w-20 h-2" />
                      <span className="text-sm font-medium">90%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Technical Skills</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={65} className="w-20 h-2" />
                      <span className="text-sm font-medium">65%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Feedback</h4>
                <p className="text-sm text-muted-foreground">
                  {passedTest 
                    ? "Congratulations! You've successfully passed the aptitude test. Your strong performance in logical reasoning and verbal comprehension particularly stood out. Your results have been shared with the recruiter."
                    : "While you didn't pass this time, you showed good potential in several areas. Consider focusing on quantitative analysis and technical skills for improvement. You have retake opportunities available."
                  }
                </p>
              </div>

              {/* Retake Information */}
              {canRetake && (
                <Alert>
                  <RefreshCw className="h-4 w-4" />
                  <AlertDescription>
                    <p className="font-medium">Retake Available</p>
                    <p className="text-sm">
                      You have {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} remaining. 
                      You can retake the test to improve your score.
                    </p>
                  </AlertDescription>
                </Alert>
              )}

              {/* No Retakes Left */}
              {!canRetake && testData.attemptsUsed >= testData.attemptsAllowed && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="font-medium">No Retakes Remaining</p>
                    <p className="text-sm">
                      You have used all available attempts for this test. Your results have been shared with the recruiter.
                    </p>
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={onNavigateToProfile}>
              Back to Dashboard
            </Button>
            {canRetake && (
              <Button onClick={onRetakeTest} className="min-w-32">
                <RefreshCw className="h-4 w-4 mr-2" />
                Retake Test
              </Button>
            )}
          </div>

          {/* Additional Information */}
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="text-sm text-muted-foreground space-y-2">
                  <h4 className="font-medium text-foreground">What happens next?</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Your results have been automatically shared with the recruiter</li>
                    <li>You'll receive a detailed report via email within 24 hours</li>
                    <li>The recruiter may contact you for the next steps in the hiring process</li>
                    {canRetake && <li>If you choose to retake, your highest score will be considered</li>}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}