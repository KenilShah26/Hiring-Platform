import { FileX, Briefcase, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';

interface TestEmptyProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function TestEmpty({ onNavigateToProfile, onLogout }: TestEmptyProps) {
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
                {/* Empty State Icon */}
                <div className="mx-auto w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center">
                  <FileX className="h-10 w-10 text-muted-foreground" />
                </div>

                {/* Empty State Content */}
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">No Tests Scheduled</h2>
                  <p className="text-muted-foreground">
                    You don't have any aptitude tests scheduled at the moment.
                  </p>
                </div>

                {/* What to do next */}
                <div className="bg-muted/50 rounded-lg p-4 text-left">
                  <h4 className="font-medium mb-3 text-center">What you can do:</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-3">
                      <Briefcase className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Browse Job Opportunities</p>
                        <p className="text-muted-foreground text-xs">
                          Explore available positions that match your skills
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Calendar className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Complete Your Profile</p>
                        <p className="text-muted-foreground text-xs">
                          Ensure your profile is 100% complete to attract recruiters
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-3">
                  <Button onClick={onNavigateToProfile} className="w-full">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Browse Jobs
                  </Button>
                  <Button variant="outline" onClick={onNavigateToProfile} className="w-full">
                    Go to Dashboard
                  </Button>
                </div>

                {/* Additional Info */}
                <div className="text-xs text-muted-foreground">
                  <p>
                    Tests will appear here when recruiters invite you to take assessments 
                    as part of their hiring process.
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