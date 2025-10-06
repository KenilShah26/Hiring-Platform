import { useState } from 'react';
import { ArrowLeft, Calendar, FileText, AlertTriangle, Eye, User, LogOut, Users, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Avatar, AvatarFallback } from '../ui/avatar';
import type { Application } from '../JobsLayout';

interface MyApplicationsProps {
  applications: Application[];
  onWithdraw: (applicationId: string) => void;
  onViewJob: (jobId: string) => void;
  onBackToBrowse: () => void;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

const statusConfig = {
  'applied': { label: 'Applied', icon: '📄', color: 'bg-blue-100 text-blue-800' },
  'screening': { label: 'Screening', icon: '🔍', color: 'bg-yellow-100 text-yellow-800' },
  'test-scheduled': { label: 'Test Scheduled', icon: '📝', color: 'bg-purple-100 text-purple-800' },
  'test-in-progress': { label: 'Test In Progress', icon: '⏳', color: 'bg-orange-100 text-orange-800' },
  'test-passed': { label: 'Test Passed', icon: '✅', color: 'bg-green-100 text-green-800' },
  'test-failed': { label: 'Test Failed', icon: '❌', color: 'bg-red-100 text-red-800' },
  'interview-scheduled': { label: 'Interview Scheduled', icon: '🎥', color: 'bg-blue-100 text-blue-800' },
  'interview-completed': { label: 'Interview Completed', icon: '✅', color: 'bg-green-100 text-green-800' },
  'offer': { label: 'Offer Received', icon: '🎉', color: 'bg-green-100 text-green-800' },
  'rejected': { label: 'Rejected', icon: '❌', color: 'bg-red-100 text-red-800' },
  'withdrawn': { label: 'Withdrawn', icon: '🚫', color: 'bg-gray-100 text-gray-800' }
};

const timelineSteps = [
  'applied',
  'screening', 
  'test-scheduled',
  'test-passed',
  'interview-scheduled',
  'interview-completed',
  'offer'
];

export function MyApplications({ 
  applications, 
  onWithdraw, 
  onViewJob, 
  onBackToBrowse, 
  onNavigateToProfile, 
  onLogout 
}: MyApplicationsProps) {
  const [withdrawingId, setWithdrawingId] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const canWithdraw = (status: Application['status']) => {
    return !['offer', 'rejected', 'withdrawn', 'interview-completed'].includes(status);
  };

  const getStatusIndex = (status: Application['status']) => {
    return timelineSteps.indexOf(status);
  };

  const ApplicationTimeline = ({ application }: { application: Application }) => {
    const currentIndex = getStatusIndex(application.status);
    const isCompleted = ['offer', 'rejected', 'withdrawn'].includes(application.status);
    const isFailed = ['test-failed', 'rejected', 'withdrawn'].includes(application.status);

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm">Application Progress</h4>
          <Badge className={statusConfig[application.status].color}>
            <span className="mr-1">{statusConfig[application.status].icon}</span>
            {statusConfig[application.status].label}
          </Badge>
        </div>
        
        {/* Desktop Timeline - Horizontal */}
        <div className="hidden md:block">
          <div className="flex items-center justify-between relative">
            {timelineSteps.map((step, index) => {
              const config = statusConfig[step as keyof typeof statusConfig];
              const isActive = index <= currentIndex && !isFailed;
              const isCurrent = index === currentIndex && !isCompleted;
              
              return (
                <div key={step} className="flex flex-col items-center relative z-10">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs border-2 ${
                      isActive 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : 'bg-background border-muted-foreground/30 text-muted-foreground'
                    }`}
                  >
                    {isActive ? '✓' : index + 1}
                  </div>
                  <span className={`text-xs mt-2 text-center max-w-20 ${
                    isActive ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {config.label}
                  </span>
                  {isCurrent && (
                    <div className="absolute -bottom-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
                  )}
                </div>
              );
            })}
            
            {/* Connecting line */}
            <div className="absolute top-4 left-4 right-4 h-0.5 bg-muted-foreground/20">
              <div 
                className="h-full bg-primary transition-all duration-500"
                style={{ 
                  width: `${isFailed ? 0 : (currentIndex / (timelineSteps.length - 1)) * 100}%` 
                }}
              />
            </div>
          </div>
        </div>

        {/* Mobile Timeline - Vertical */}
        <div className="md:hidden space-y-3">
          {timelineSteps.map((step, index) => {
            const config = statusConfig[step as keyof typeof statusConfig];
            const isActive = index <= currentIndex && !isFailed;
            const isCurrent = index === currentIndex && !isCompleted;
            
            return (
              <div key={step} className="flex items-center gap-3">
                <div 
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 shrink-0 ${
                    isActive 
                      ? 'bg-primary border-primary text-primary-foreground' 
                      : 'bg-background border-muted-foreground/30 text-muted-foreground'
                  }`}
                >
                  {isActive ? '✓' : index + 1}
                </div>
                <span className={`text-sm ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {config.label}
                </span>
                {isCurrent && (
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                )}
              </div>
            );
          })}
        </div>

        {/* Status-specific messages */}
        {application.status === 'withdrawn' && (
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm text-gray-600">
              You withdrew this application on {formatDate(application.timeline[application.timeline.length - 1].date)}.
            </p>
          </div>
        )}

        {application.status === 'rejected' && (
          <div className="bg-red-50 p-3 rounded-lg">
            <p className="text-sm text-red-600">
              Unfortunately, your application was not successful. Keep applying to other opportunities!
            </p>
          </div>
        )}

        {application.status === 'offer' && (
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-sm text-green-600">
              Congratulations! You've received an offer for this position.
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBackToBrowse} aria-label="Go back to job listings">
                <ArrowLeft className="h-4 w-4" />
                Back to Jobs
              </Button>
              <h1 className="text-xl">My Applications</h1>
            </div>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuItem onClick={onNavigateToProfile}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onBackToBrowse}>
                  <Users className="mr-2 h-4 w-4" />
                  Browse Jobs
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Title Section */}
        <div className="mb-8">
          <h2>My Applications</h2>
          <p className="text-muted-foreground">Track your application progress.</p>
        </div>

        {/* Applications List */}
        {applications.length === 0 ? (
          /* Empty State */
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">📁</div>
              <h3>No applications yet</h3>
              <p className="text-muted-foreground mb-6">
                You haven't applied to any jobs yet. Start exploring opportunities!
              </p>
              <Button onClick={onBackToBrowse}>
                Browse Jobs
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {applications.map(application => (
              <Card key={application.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{application.job.companyLogo || '🏢'}</div>
                      <div>
                        <CardTitle className="text-lg mb-1">{application.job.title}</CardTitle>
                        <p className="text-muted-foreground">{application.job.company}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>Applied {formatDate(application.appliedDate)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            <span>{application.resumeUsed}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => onViewJob(application.jobId)}>
                        <Eye className="h-4 w-4 mr-1" />
                        View Job
                      </Button>
                      
                      {canWithdraw(application.status) && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4 mr-1" />
                              Withdraw
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle className="flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5 text-destructive" />
                                Withdraw Application
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to withdraw your application for{' '}
                                <strong>{application.job.title}</strong> at{' '}
                                <strong>{application.job.company}</strong>? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => onWithdraw(application.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Withdraw Application
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <Separator />
                
                <CardContent className="pt-6">
                  <ApplicationTimeline application={application} />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}