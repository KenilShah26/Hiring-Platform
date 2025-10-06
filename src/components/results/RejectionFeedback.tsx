import { ArrowLeft, Award, Search, MessageCircle, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ApplicationData {
  id: string;
  jobTitle: string;
  company: string;
  status: 'selected' | 'rejected' | 'on-hold';
}

interface RejectionFeedbackProps {
  applicationData: ApplicationData;
  onViewFeedback: () => void;
  onBack: () => void;
}

export function RejectionFeedback({
  applicationData,
  onViewFeedback,
  onBack
}: RejectionFeedbackProps) {
  const handleBrowseJobs = () => {
    // This would typically navigate to the jobs section
    console.log('Navigate to jobs section');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-6">
        <div className="w-40 h-40 mx-auto rounded-lg overflow-hidden">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=400&fit=crop&crop=center"
            alt="Professional farewell illustration"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="space-y-3">
          <h2>Application Closed</h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            We appreciate your efforts and time.
          </p>
          <p className="text-muted-foreground">
            While we've decided to move forward with other candidates, 
            your skills and experience are valuable.
          </p>
        </div>
      </div>

      {/* Main Message Card */}
      <Card className="border-muted">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Heart className="h-5 w-5 text-muted-foreground" />
            Thank You
          </CardTitle>
          <CardDescription>
            For your interest in the {applicationData.jobTitle} position at {applicationData.company}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              After careful consideration, we have decided to proceed with other candidates 
              whose background more closely aligns with our current needs. This decision 
              does not reflect on your qualifications or potential.
            </p>
            
            <div className="bg-muted/30 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                Feedback from interviewer(s) is available for your reference to help 
                guide your professional development.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onViewFeedback}>
          <CardHeader className="text-center">
            <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>View Feedback</CardTitle>
            <CardDescription>
              Get insights from your interview performance
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button variant="outline" className="w-full" aria-label="View detailed feedback">
              <MessageCircle className="h-4 w-4 mr-2" />
              View Feedback
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleBrowseJobs}>
          <CardHeader className="text-center">
            <div className="w-12 h-12 mx-auto rounded-lg bg-success/10 flex items-center justify-center mb-3">
              <Search className="h-6 w-6 text-success" />
            </div>
            <CardTitle>Explore Opportunities</CardTitle>
            <CardDescription>
              Discover other positions that match your skills
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button className="w-full bg-success text-success-foreground hover:bg-success/90" aria-label="Browse more job opportunities">
              <Search className="h-4 w-4 mr-2" />
              Browse More Jobs
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Encouragement Section */}
      <Card className="bg-gradient-to-r from-primary/5 to-success/5 border-primary/20">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h3>Keep Moving Forward</h3>
            <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Every interview is a learning opportunity. We encourage you to apply for future 
              openings that align with your career goals. Your persistence and dedication 
              will lead you to the right opportunity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="font-medium">Stay Connected</div>
                <div className="text-sm text-muted-foreground">Follow our career updates</div>
              </div>
              <div className="text-center">
                <div className="font-medium">Keep Learning</div>
                <div className="text-sm text-muted-foreground">Enhance your skills</div>
              </div>
              <div className="text-center">
                <div className="font-medium">Apply Again</div>
                <div className="text-sm text-muted-foreground">Check future openings</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Info */}
      <Card>
        <CardHeader>
          <CardTitle>Application Timeline</CardTitle>
          <CardDescription>Your journey with us</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-success"></div>
              <div className="text-sm">
                <span className="font-medium">Application Submitted</span>
                <span className="text-muted-foreground ml-2">Reviewed and shortlisted</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-success"></div>
              <div className="text-sm">
                <span className="font-medium">Interview Process</span>
                <span className="text-muted-foreground ml-2">Completed successfully</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
              <div className="text-sm">
                <span className="font-medium">Final Decision</span>
                <span className="text-muted-foreground ml-2">Application closed</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Back Button */}
      <div className="flex justify-center pt-4">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Results
        </Button>
      </div>
    </div>
  );
}