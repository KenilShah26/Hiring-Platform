import { CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { TestData } from '../TestsLayout';

interface TestSubmissionProps {
  testData: TestData;
  onViewResults: () => void;
  onNavigateToProfile: () => void;
}

export function TestSubmission({ testData, onViewResults, onNavigateToProfile }: TestSubmissionProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md mx-auto px-4">
        <Card className="text-center">
          <CardContent className="pt-12 pb-8">
            <div className="space-y-6">
              {/* Success Icon */}
              <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>

              {/* Success Message */}
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold">Test Submitted Successfully!</h2>
                <p className="text-muted-foreground">
                  Your answers have been recorded and submitted to the recruiter.
                </p>
              </div>

              {/* Test Info */}
              <div className="bg-muted/50 rounded-lg p-4 text-sm">
                <div className="space-y-1">
                  <p><strong>Test:</strong> {testData.title}</p>
                  <p><strong>Submitted:</strong> {new Date().toLocaleString()}</p>
                  <p><strong>Attempt:</strong> {testData.attemptsUsed + 1} of {testData.attemptsAllowed}</p>
                </div>
              </div>

              {/* Next Steps */}
              <div className="text-sm text-muted-foreground text-left space-y-2">
                <h4 className="font-medium text-foreground">What happens next?</h4>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Your test is being evaluated</li>
                  <li>Results will be available shortly</li>
                  <li>You'll receive an email notification when ready</li>
                  <li>The recruiter has been notified of your submission</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-3">
                <Button onClick={onViewResults} className="w-full">
                  View Results
                </Button>
                <Button variant="outline" onClick={onNavigateToProfile} className="w-full">
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}