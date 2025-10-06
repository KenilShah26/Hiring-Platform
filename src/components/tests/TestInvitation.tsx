import { Calendar, Clock, AlertCircle, Camera, Mic, Monitor, Accessibility } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { TestData } from '../TestsLayout';

interface TestInvitationProps {
  testData: TestData;
  onStartTest: () => void;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function TestInvitation({ testData, onStartTest, onNavigateToProfile, onLogout }: TestInvitationProps) {
  const isTestStartTime = new Date() >= testData.scheduledAt;
  const timeUntilTest = testData.scheduledAt.getTime() - Date.now();
  const remainingAttempts = testData.attemptsAllowed - testData.attemptsUsed;

  const formatTimeRemaining = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    return `${minutes}m`;
  };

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
            <h2>Aptitude Test Scheduled</h2>
            <p className="text-muted-foreground">
              Your test has been scheduled. Please review the details below.
            </p>
          </div>

          {/* Test Details Card */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{testData.title}</span>
                <Badge variant={testData.status === 'scheduled' ? 'default' : 'secondary'}>
                  {testData.status.charAt(0).toUpperCase() + testData.status.slice(1)}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Date & Time</p>
                    <p className="text-sm text-muted-foreground">
                      {testData.scheduledAt.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testData.scheduledAt.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Duration</p>
                    <p className="text-sm text-muted-foreground">
                      {testData.duration} minutes
                    </p>
                  </div>
                </div>
              </div>

              {/* Attempts */}
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Attempts</p>
                  <p className="text-sm text-muted-foreground">
                    {remainingAttempts} of {testData.attemptsAllowed} remaining
                  </p>
                </div>
              </div>

              {/* Proctoring Notice */}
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

              {/* Accessibility Notice */}
              <Alert>
                <Accessibility className="h-4 w-4" />
                <AlertDescription>
                  <p className="font-medium">Accessibility Support</p>
                  <p className="text-sm">
                    Keyboard navigation and screen reader captions are supported throughout the test.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Time until test */}
              {!isTestStartTime && timeUntilTest > 0 && (
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Test starts in</p>
                  <p className="text-lg font-medium text-primary">
                    {formatTimeRemaining(timeUntilTest)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={onNavigateToProfile}
            >
              Back to Dashboard
            </Button>
            <Button
              onClick={onStartTest}
              disabled={!isTestStartTime || remainingAttempts === 0}
              className="min-w-32"
            >
              {!isTestStartTime ? 'Start Test' : 
               remainingAttempts === 0 ? 'No Attempts Left' : 'Start Test'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}