import { CheckCircle, XCircle, Clock, FileText, Briefcase, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';
import { InterviewData } from '../InterviewsLayout';

interface FeedbackResultProps {
  interviewData: InterviewData;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function FeedbackResult({ interviewData, onNavigateToProfile, onLogout }: FeedbackResultProps) {
  if (!interviewData.result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-6">
            <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3>Feedback Pending</h3>
            <p className="text-muted-foreground">
              Interview feedback is still being prepared. Please check back later.
            </p>
            <Button onClick={onNavigateToProfile} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { result } = interviewData;
  
  const getStatusIcon = () => {
    switch (result.status) {
      case 'selected':
        return <CheckCircle className="h-12 w-12 text-success" />;
      case 'rejected':
        return <XCircle className="h-12 w-12 text-destructive" />;
      case 'on-hold':
        return <Clock className="h-12 w-12 text-amber-500" />;
    }
  };

  const getStatusColor = () => {
    switch (result.status) {
      case 'selected':
        return 'text-success';
      case 'rejected':
        return 'text-destructive';
      case 'on-hold':
        return 'text-amber-600';
    }
  };

  const getStatusMessage = () => {
    switch (result.status) {
      case 'selected':
        return "Congratulations! You've been shortlisted for the next round.";
      case 'rejected':
        return "Thank you for your time. Here's feedback from the interviewer.";
      case 'on-hold':
        return "Your application is currently on hold. We'll update you soon.";
    }
  };

  const getStatusTitle = () => {
    switch (result.status) {
      case 'selected':
        return 'Selected ✅';
      case 'rejected':
        return 'Not Selected ❌';
      case 'on-hold':
        return 'On Hold 🕒';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl">Interview Result</h1>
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
            <h2>Interview Result</h2>
            <p className="text-muted-foreground">
              {interviewData.jobTitle} - {interviewData.type} Interview
            </p>
          </div>

          {/* Result Card */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">
                {getStatusIcon()}
              </div>
              <CardTitle className={`text-2xl ${getStatusColor()}`}>
                {getStatusTitle()}
              </CardTitle>
              <p className="text-muted-foreground">
                {getStatusMessage()}
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Interview Summary */}
              <div className="bg-muted rounded-lg p-4 space-y-3">
                <h4 className="font-medium">Interview Summary</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Position:</span>
                    <span className="text-muted-foreground">{interviewData.jobTitle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Type:</span>
                    <Badge variant="outline">{interviewData.type}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Date:</span>
                    <span className="text-muted-foreground">
                      {interviewData.scheduledAt.toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Duration:</span>
                    <span className="text-muted-foreground">{interviewData.duration} minutes</span>
                  </div>
                </div>
              </div>

              {/* Feedback Section */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <FileText className="h-5 w-5 text-primary" />
                  <h4 className="font-medium">Interviewer Feedback</h4>
                </div>
                <Textarea
                  value={result.feedback}
                  readOnly
                  className="min-h-32 bg-muted/50 resize-none cursor-default"
                />
              </div>

              {/* Next Steps */}
              {result.status === 'selected' && (
                <Alert className="border-success/20 bg-success/5">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <p className="font-medium text-success">Next Steps</p>
                      <ul className="text-sm space-y-1 list-disc list-inside">
                        <li>You will be contacted by HR within 2-3 business days</li>
                        <li>Prepare for the next round of interviews</li>
                        <li>Keep an eye on your email for further instructions</li>
                        {result.offerLetter && <li>Your offer letter will be sent separately</li>}
                      </ul>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {result.status === 'rejected' && (
                <Alert className="border-blue-200 bg-blue-50">
                  <Briefcase className="h-4 w-4 text-blue-600" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <p className="font-medium text-blue-800">Don't Give Up!</p>
                      <p className="text-sm text-blue-700">
                        While this opportunity didn't work out, we encourage you to apply for other positions 
                        that match your skills and experience.
                      </p>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {result.status === 'on-hold' && (
                <Alert className="border-amber-200 bg-amber-50">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <p className="font-medium text-amber-800">Application On Hold</p>
                      <p className="text-sm text-amber-700">
                        Your application is currently being reviewed further. We'll update you with a 
                        decision within the next week.
                      </p>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={onNavigateToProfile}
                  className="sm:flex-1"
                >
                  Back to Dashboard
                </Button>
                
                {result.status === 'selected' && result.offerLetter && (
                  <Button className="sm:flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    View Offer Letter
                  </Button>
                )}
                
                {result.status === 'rejected' && (
                  <Button className="sm:flex-1">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Browse Other Jobs
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Support */}
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground">
              Have questions about your interview or feedback?{' '}
              <a href="mailto:hr@company.com" className="text-primary hover:underline">
                Contact our HR team
              </a>
              {' '}for assistance.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}