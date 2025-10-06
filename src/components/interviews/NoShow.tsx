import { Clock, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { InterviewData } from '../InterviewsLayout';

interface NoShowProps {
  interviewData: InterviewData;
  onNavigateToProfile: () => void;
}

export function NoShow({ interviewData, onNavigateToProfile }: NoShowProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-6">
        {/* Main Card */}
        <Card className="text-center">
          <CardContent className="pt-8 pb-6">
            <div className="space-y-6">
              {/* Icon */}
              <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
                <Clock className="h-8 w-8 text-destructive" />
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h2 className="text-destructive">You missed the interview</h2>
                <p className="text-muted-foreground">
                  The interview window has closed as you didn't join within the allowed time.
                </p>
              </div>

              {/* Interview Details */}
              <div className="bg-muted rounded-lg p-4 text-left space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Interview:</span>
                  <span className="text-muted-foreground">{interviewData.jobTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Type:</span>
                  <span className="text-muted-foreground">{interviewData.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Scheduled:</span>
                  <span className="text-muted-foreground">
                    {interviewData.scheduledAt.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })} at {interviewData.scheduledAt.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>

              {/* Next Steps Alert */}
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <p className="font-medium">What happens next?</p>
                    <ul className="text-sm space-y-1 list-disc list-inside text-left">
                      <li>The HR team has been notified about the missed interview</li>
                      <li>You may be contacted to reschedule if circumstances allow</li>
                      <li>Contact HR immediately if you had technical difficulties</li>
                    </ul>
                  </div>
                </AlertDescription>
              </Alert>

              {/* Contact Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="space-y-2">
                  <p className="font-medium text-blue-800">Need to reschedule?</p>
                  <p className="text-sm text-blue-700">
                    Please contact HR if you want to reschedule or if you experienced technical difficulties.
                  </p>
                  <div className="text-sm text-blue-600 space-y-1">
                    <p><strong>Email:</strong> hr@company.com</p>
                    <p><strong>Phone:</strong> (555) 123-4567</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button 
                onClick={onNavigateToProfile}
                className="w-full"
              >
                Back to Dashboard
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Additional Help */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            For immediate assistance, please call our support line at{' '}
            <span className="font-medium text-primary">(555) 987-6543</span>
          </p>
        </div>
      </div>
    </div>
  );
}