import { CheckCircle, Star, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { InterviewData } from '../InterviewsLayout';

interface CompletionProps {
  interviewData: InterviewData;
  onViewFeedback: () => void;
  onNavigateToProfile: () => void;
}

export function Completion({ interviewData, onViewFeedback, onNavigateToProfile }: CompletionProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-lg w-full space-y-6">
        {/* Main Completion Card */}
        <Card className="text-center">
          <CardContent className="pt-8 pb-6">
            <div className="space-y-6">
              {/* Success Icon */}
              <div className="mx-auto w-20 h-20 bg-success/10 rounded-full flex items-center justify-center">
                <CheckCircle className="h-10 w-10 text-success" />
              </div>

              {/* Title & Message */}
              <div className="space-y-3">
                <h2 className="text-success">Interview Completed!</h2>
                <p className="text-muted-foreground">
                  Thank you for attending the interview. The recruiter will share feedback soon.
                </p>
              </div>

              {/* Interview Summary */}
              <div className="bg-muted rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Interview:</span>
                  <span className="text-muted-foreground">{interviewData.jobTitle}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Type:</span>
                  <Badge variant="outline" className="ml-2">
                    {interviewData.type} Interview
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Duration:</span>
                  <span className="text-muted-foreground">{interviewData.duration} minutes</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Date:</span>
                  <span className="text-muted-foreground">
                    {interviewData.scheduledAt.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-600" />
                    <p className="font-medium text-blue-800">What's Next?</p>
                  </div>
                  <ul className="text-sm text-blue-700 space-y-1 text-left">
                    <li>• Our team is reviewing your interview performance</li>
                    <li>• You'll receive feedback within 2-3 business days</li>
                    <li>• Check your email and dashboard for updates</li>
                    <li>• We'll notify you about the next steps in the process</li>
                  </ul>
                </div>
              </div>

              {/* Rating Prompt */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="space-y-3">
                  <p className="font-medium">How was your interview experience?</p>
                  <div className="flex justify-center space-x-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                      >
                        <Star className="h-6 w-6 text-gray-300 hover:text-yellow-400 fill-current" />
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Your feedback helps us improve our interview process
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={onNavigateToProfile}
                  className="flex-1"
                >
                  Back to Dashboard
                </Button>
                
                <Button 
                  onClick={onViewFeedback}
                  className="flex-1"
                >
                  View Results
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Have questions about the interview process?
          </p>
          <p className="text-sm">
            Contact us at{' '}
            <a href="mailto:hr@company.com" className="text-primary hover:underline">
              hr@company.com
            </a>
            {' '}or call{' '}
            <span className="font-medium text-primary">(555) 123-4567</span>
          </p>
        </div>
      </div>
    </div>
  );
}