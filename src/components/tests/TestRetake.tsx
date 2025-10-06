import { ArrowLeft, AlertTriangle, RefreshCw, Clock, Users, Camera, Mic, Monitor } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';
import { TestData } from '../TestsLayout';

interface TestRetakeProps {
  testData: TestData;
  onStartRetake: () => void;
  onBack: () => void;
}

export function TestRetake({ testData, onStartRetake, onBack }: TestRetakeProps) {
  const remainingAttempts = testData.attemptsAllowed - testData.attemptsUsed;
  const isFinalAttempt = remainingAttempts === 1;

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h2>Retake Test</h2>
              <p className="text-muted-foreground">
                Prepare for your retake attempt.
              </p>
            </div>
          </div>

          {/* Final Attempt Warning */}
          {isFinalAttempt && (
            <Alert className="border-amber-200 bg-amber-50">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription>
                <p className="font-medium text-amber-800">This is your final attempt</p>
                <p className="text-amber-700">
                  You have only <strong>1 attempt</strong> remaining. Make sure you're well-prepared before starting.
                </p>
              </AlertDescription>
            </Alert>
          )}

          {/* Test Details */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <RefreshCw className="h-5 w-5 text-primary" />
                  <span>{testData.title} - Retake</span>
                </CardTitle>
                <Badge variant={isFinalAttempt ? 'destructive' : 'default'}>
                  {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} left
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Test Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Duration</p>
                    <p className="text-sm text-muted-foreground">
                      {testData.duration} minutes
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Questions</p>
                    <p className="text-sm text-muted-foreground">
                      {testData.totalQuestions} total
                    </p>
                  </div>
                </div>
              </div>

              {/* Previous Performance */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Previous Attempt</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>• Score: 78%</p>
                  <p>• Status: Did not meet passing criteria</p>
                  <p>• Areas for improvement: Quantitative analysis, Technical skills</p>
                </div>
              </div>

              {/* Retake Guidelines */}
              <div className="space-y-4">
                <h4 className="font-medium">Retake Guidelines</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>Your highest score will be considered for final evaluation</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>The same test format and duration apply</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>Questions may be different from your previous attempt</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p>All proctoring rules and monitoring remain in effect</p>
                  </div>
                </div>
              </div>

              {/* Proctoring Reminder */}
              {testData.isProctoringEnabled && (
                <Alert>
                  <Monitor className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <p className="font-medium">Proctoring Enabled</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <Camera className="h-4 w-4" />
                          <span>Camera monitoring</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Mic className="h-4 w-4" />
                          <span>Microphone recording</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Monitor className="h-4 w-4" />
                          <span>Tab monitoring</span>
                        </div>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {/* Preparation Tips */}
              <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                <h4 className="font-medium text-success-foreground mb-2">Tips for Success</h4>
                <div className="text-sm text-success-foreground/80 space-y-1">
                  <p>• Review areas where you scored lower in the previous attempt</p>
                  <p>• Ensure you have a stable internet connection</p>
                  <p>• Find a quiet, well-lit environment</p>
                  <p>• Have a backup power source if possible</p>
                  <p>• Test your camera and microphone beforehand</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={onBack}>
              Go Back
            </Button>
            <Button onClick={onStartRetake} className="min-w-32">
              <RefreshCw className="h-4 w-4 mr-2" />
              Start Retake
            </Button>
          </div>

          {/* Important Notice */}
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="text-sm text-muted-foreground space-y-2">
                  <h4 className="font-medium text-foreground">Important Notice</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Once you start the retake, the timer cannot be paused</li>
                    <li>Technical issues during the test should be reported immediately</li>
                    <li>Your retake results will replace your previous attempt in the evaluation</li>
                    <li>The recruiter will be notified when you complete your retake</li>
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