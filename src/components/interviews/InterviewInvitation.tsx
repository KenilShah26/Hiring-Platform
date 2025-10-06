import { Calendar, Clock, Video, Users, AlertCircle, Accessibility } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { InterviewData } from '../InterviewsLayout';

interface InterviewInvitationProps {
  interviewData: InterviewData;
  onJoinInterview: () => void;
  onReschedule: () => void;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function InterviewInvitation({ 
  interviewData, 
  onJoinInterview, 
  onReschedule,
  onNavigateToProfile, 
  onLogout 
}: InterviewInvitationProps) {
  const timeUntilInterview = interviewData.scheduledAt.getTime() - Date.now();
  const canJoinNow = timeUntilInterview <= 10 * 60000 && timeUntilInterview > -30 * 60000; // 10 min before to 30 min after

  const formatTimeRemaining = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    return `${minutes}m`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Technical': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'HR': return 'bg-green-100 text-green-800 border-green-200';
      case 'Final': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl">InterviewPortal</h1>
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
            <h2>Interview Scheduled</h2>
            <p className="text-muted-foreground">
              Your interview details are below.
            </p>
          </div>

          {/* Interview Details Card */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{interviewData.jobTitle}</span>
                <Badge className={getTypeColor(interviewData.type)}>
                  {interviewData.type} Interview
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
                      {interviewData.scheduledAt.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {interviewData.scheduledAt.toLocaleTimeString('en-US', {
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
                      {interviewData.duration} minutes
                    </p>
                  </div>
                </div>
              </div>

              {/* Interview Mode */}
              <div className="flex items-center space-x-3">
                <Video className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Interview Mode</p>
                  <p className="text-sm text-muted-foreground">
                    {interviewData.mode}
                    {interviewData.meetingLink && (
                      <span> with fallback link</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Interviewers */}
              <div className="flex items-start space-x-3">
                <Users className="h-5 w-5 text-primary mt-1" />
                <div className="flex-1">
                  <p className="font-medium mb-2">Interviewers</p>
                  <div className="space-y-2">
                    {interviewData.interviewers.map((interviewer, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {interviewer.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{interviewer.name}</p>
                          <p className="text-xs text-muted-foreground">{interviewer.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Notes */}
              {interviewData.notes && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="font-medium">Important Notes</p>
                    <p className="text-sm">{interviewData.notes}</p>
                  </AlertDescription>
                </Alert>
              )}

              {/* Accessibility Notice */}
              <Alert>
                <Accessibility className="h-4 w-4" />
                <AlertDescription>
                  <p className="font-medium">Accessibility Support</p>
                  <p className="text-sm">
                    Keyboard shortcuts, live captions, and screen reader support are available.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Time until interview */}
              {!canJoinNow && timeUntilInterview > 0 && (
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Interview starts in</p>
                  <p className="text-lg font-medium text-primary">
                    {formatTimeRemaining(timeUntilInterview)}
                  </p>
                </div>
              )}

              {canJoinNow && (
                <div className="text-center p-4 bg-success/10 border border-success/20 rounded-lg">
                  <p className="text-sm text-success font-medium">
                    You can now join the interview
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              variant="outline"
              onClick={onNavigateToProfile}
            >
              Back to Dashboard
            </Button>
            
            {interviewData.canReschedule && (
              <Button
                variant="outline"
                onClick={onReschedule}
              >
                Reschedule Request
              </Button>
            )}
            
            <Button
              onClick={onJoinInterview}
              disabled={!canJoinNow}
              className="min-w-40"
            >
              {canJoinNow ? 'Join Interview' : 'Not Available Yet'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}