import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';

interface TestErrorProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function TestError({ onNavigateToProfile, onLogout }: TestErrorProps) {
  const handleRefresh = () => {
    window.location.reload();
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
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="pt-12 pb-8">
              <div className="space-y-6">
                {/* Error Icon */}
                <div className="mx-auto w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-10 w-10 text-destructive" />
                </div>

                {/* Error Content */}
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">Test Not Available</h2>
                  <p className="text-muted-foreground">
                    Your test link has expired or is invalid.
                  </p>
                </div>

                {/* Error Details */}
                <Alert className="text-left">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="font-medium">Possible reasons:</p>
                    <ul className="text-sm mt-2 space-y-1 list-disc list-inside">
                      <li>The test invitation has expired</li>
                      <li>The test has already been completed</li>
                      <li>The test link is invalid or corrupted</li>
                      <li>Technical issues with the testing system</li>
                    </ul>
                  </AlertDescription>
                </Alert>

                {/* What to do next */}
                <div className="bg-muted/50 rounded-lg p-4 text-left text-sm">
                  <h4 className="font-medium mb-2">What you can do:</h4>
                  <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                    <li>Contact the recruiter who sent you the test invitation</li>
                    <li>Check your email for a new or updated test link</li>
                    <li>Verify that you're using the correct test URL</li>
                    <li>Try refreshing the page or clearing your browser cache</li>
                  </ul>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-3">
                  <Button onClick={handleRefresh} variant="outline" className="w-full">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Page
                  </Button>
                  <Button onClick={onNavigateToProfile} className="w-full">
                    <Home className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </Button>
                </div>

                {/* Support Info */}
                <div className="text-xs text-muted-foreground border-t pt-4">
                  <p className="font-medium mb-1">Need help?</p>
                  <p>
                    If you continue to experience issues, please contact the recruiter 
                    or reach out to our support team with the error details.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}