import { Calendar, FileText, Award, Building2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';

type ApplicationStatus = 'selected' | 'rejected' | 'on-hold';

interface ApplicationData {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  status: ApplicationStatus;
  dateCompleted: string;
  message: {
    selected: string;
    rejected: string;
    'on-hold': string;
  };
}

interface ApplicationResultProps {
  applicationData: ApplicationData;
  onViewFeedback: () => void;
  onViewOffer: () => void;
  onViewRejection: () => void;
  getStatusColor: (status: ApplicationStatus) => string;
  getStatusIcon: (status: ApplicationStatus) => string;
  getStatusText: (status: ApplicationStatus) => string;
}

export function ApplicationResult({
  applicationData,
  onViewFeedback,
  onViewOffer,
  onViewRejection,
  getStatusColor,
  getStatusIcon,
  getStatusText
}: ApplicationResultProps) {
  const getMessage = () => {
    return applicationData.message[applicationData.status];
  };

  const getIllustration = () => {
    switch (applicationData.status) {
      case 'selected':
        return 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop&crop=center';
      case 'rejected':
        return 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=300&fit=crop&crop=center';
      case 'on-hold':
        return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center';
      default:
        return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="w-32 h-32 mx-auto rounded-lg overflow-hidden mb-6">
          <ImageWithFallback 
            src={getIllustration()}
            alt={`Application ${applicationData.status}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-2">
          <h2>Application Result</h2>
          <p className="text-muted-foreground">
            Here's the outcome of your application.
          </p>
        </div>
      </div>

      {/* Result Summary Card */}
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden border">
              <ImageWithFallback 
                src={applicationData.companyLogo}
                alt={`${applicationData.company} logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <CardTitle className="flex items-center gap-2">
                {applicationData.jobTitle}
                <Badge className={getStatusColor(applicationData.status)}>
                  <span className="mr-1">{getStatusIcon(applicationData.status)}</span>
                  {getStatusText(applicationData.status)}
                </Badge>
              </CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                {applicationData.company}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>Application ID:</span>
              <span className="font-medium text-foreground">{applicationData.id}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Date Completed:</span>
              <span className="font-medium text-foreground">
                {new Date(applicationData.dateCompleted).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>

          <div className="text-center p-6 bg-muted/30 rounded-lg">
            <p className="text-lg">
              {getMessage()}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button 
              variant="outline" 
              onClick={onViewFeedback}
              className="gap-2"
              aria-label="View detailed feedback from interviewers"
            >
              <Award className="h-4 w-4" />
              View Feedback
            </Button>
            
            {applicationData.status === 'selected' && (
              <Button 
                onClick={onViewOffer}
                className="gap-2"
                aria-label="View and manage your offer letter"
              >
                <FileText className="h-4 w-4" />
                View Offer Letter
              </Button>
            )}

            {applicationData.status === 'rejected' && (
              <Button 
                variant="outline"
                onClick={onViewRejection}
                className="gap-2"
                aria-label="View rejection details and next steps"
              >
                <FileText className="h-4 w-4" />
                View Details
              </Button>
            )}
          </div>

          {/* Additional Actions for On Hold */}
          {applicationData.status === 'on-hold' && (
            <div className="text-center text-sm text-muted-foreground">
              <p>We appreciate your patience. You will be notified once a decision is made.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">3</div>
            <div className="text-sm text-muted-foreground">Interview Rounds</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">4.7</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">
              {applicationData.status === 'selected' ? '✓' : applicationData.status === 'rejected' ? '✗' : '⏳'}
            </div>
            <div className="text-sm text-muted-foreground">Final Status</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}