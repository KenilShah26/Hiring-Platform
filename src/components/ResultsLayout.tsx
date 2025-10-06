import { useState } from 'react';
import { ArrowLeft, User, LogOut, Home, Briefcase, FileText, Video, Medal } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ApplicationResult } from './ApplicationResult';
import { FeedbackDetails } from './FeedbackDetails';
import { OfferLetter } from './OfferLetter';
import { RejectionFeedback } from './RejectionFeedback';
import { DataCompliance } from './DataCompliance';
import { toast } from 'sonner@2.0.3';

type ResultsView = 'overview' | 'feedback' | 'offer' | 'rejection' | 'data';
type ApplicationStatus = 'selected' | 'rejected' | 'on-hold';

interface ResultsLayoutProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

// Mock data for the application result
const mockApplicationData = {
  id: "APP-2024-001",
  jobTitle: "Senior Frontend Developer",
  company: "TechCorp",
  companyLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=64&h=64&fit=crop&crop=center",
  status: 'selected' as ApplicationStatus,
  dateCompleted: "2024-03-15",
  message: {
    selected: "Congratulations! You've been offered a position at TechCorp.",
    rejected: "Thank you for participating. We encourage you to apply again in the future.",
    'on-hold': "Your profile is under review. We'll get back to you shortly."
  }
};

const mockFeedbackData = [
  {
    id: 1,
    interviewerName: "Sarah Johnson",
    interviewerRole: "Engineering Manager",
    round: "Technical Interview",
    feedbackSummary: "Excellent problem-solving skills and clean code implementation. Strong understanding of React concepts and best practices.",
    skillRating: 5,
    strengths: "Great communication, solid technical foundation, excellent debugging approach",
    improvements: "Could benefit from more experience with system design patterns"
  },
  {
    id: 2,
    interviewerName: "Mike Chen",
    interviewerRole: "Senior Developer",
    round: "Code Review",
    feedbackSummary: "Well-structured code with good attention to detail. Demonstrated strong analytical thinking during the coding session.",
    skillRating: 4,
    strengths: "Clean code structure, good testing approach, quick learner",
    improvements: "More familiarity with advanced algorithms would be helpful"
  },
  {
    id: 3,
    interviewerName: "Lisa Rodriguez",
    interviewerRole: "Product Manager",
    round: "Behavioral Interview",
    feedbackSummary: "Great cultural fit with strong collaboration skills. Shows passion for learning and growth.",
    skillRating: 5,
    strengths: "Excellent communication, team player, growth mindset",
    improvements: "Could develop more product strategy awareness"
  }
];

const mockOfferData = {
  offerId: "OFFER-2024-001",
  jobRole: "Senior Frontend Developer",
  joiningDate: "2024-04-01",
  salary: "$95,000",
  reportingManager: "Sarah Johnson",
  terms: "Standard employment terms including NDA and confidentiality agreements.",
  isAccepted: false,
  isDeclined: false
};

export function ResultsLayout({ onNavigateToProfile, onLogout }: ResultsLayoutProps) {
  const [currentView, setCurrentView] = useState<ResultsView>('overview');
  const [applicationData, setApplicationData] = useState(mockApplicationData);
  const [offerData, setOfferData] = useState(mockOfferData);

  const handleViewFeedback = () => {
    setCurrentView('feedback');
  };

  const handleViewOffer = () => {
    setCurrentView('offer');
  };

  const handleBackToOverview = () => {
    setCurrentView('overview');
  };

  const handleViewRejection = () => {
    setCurrentView('rejection');
  };

  const handleViewDataCompliance = () => {
    setCurrentView('data');
  };

  const handleAcceptOffer = () => {
    setOfferData(prev => ({ ...prev, isAccepted: true, isDeclined: false }));
    toast.success("Offer accepted successfully! HR will contact you for onboarding.");
  };

  const handleDeclineOffer = () => {
    setOfferData(prev => ({ ...prev, isDeclined: true, isAccepted: false }));
    toast.info("Offer declined. Thank you for your response.");
  };

  const handleDownloadOffer = () => {
    toast.success("Offer letter downloaded successfully!");
  };

  const handleDownloadFeedback = () => {
    toast.success("Feedback report downloaded successfully!");
  };

  const handleDataDeletion = () => {
    toast.success("Data deletion request submitted. You will be contacted within 7 business days.");
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case 'selected':
        return 'bg-success text-success-foreground';
      case 'rejected':
        return 'bg-destructive text-destructive-foreground';
      case 'on-hold':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case 'selected':
        return '✅';
      case 'rejected':
        return '❌';
      case 'on-hold':
        return '🕒';
      default:
        return '🕒';
    }
  };

  const getStatusText = (status: ApplicationStatus) => {
    switch (status) {
      case 'selected':
        return 'Selected';
      case 'rejected':
        return 'Rejected';
      case 'on-hold':
        return 'On Hold';
      default:
        return 'Pending';
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'overview':
        return (
          <ApplicationResult
            applicationData={applicationData}
            onViewFeedback={handleViewFeedback}
            onViewOffer={handleViewOffer}
            onViewRejection={handleViewRejection}
            getStatusColor={getStatusColor}
            getStatusIcon={getStatusIcon}
            getStatusText={getStatusText}
          />
        );
      case 'feedback':
        return (
          <FeedbackDetails
            feedbackData={mockFeedbackData}
            applicationData={applicationData}
            onBack={handleBackToOverview}
            onDownloadFeedback={handleDownloadFeedback}
          />
        );
      case 'offer':
        return (
          <OfferLetter
            offerData={offerData}
            applicationData={applicationData}
            onBack={handleBackToOverview}
            onAcceptOffer={handleAcceptOffer}
            onDeclineOffer={handleDeclineOffer}
            onDownloadOffer={handleDownloadOffer}
          />
        );
      case 'rejection':
        return (
          <RejectionFeedback
            applicationData={applicationData}
            onViewFeedback={handleViewFeedback}
            onBack={handleBackToOverview}
          />
        );
      case 'data':
        return (
          <DataCompliance
            onBack={handleBackToOverview}
            onDataDeletion={handleDataDeletion}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {currentView !== 'overview' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToOverview}
                  className="gap-2"
                  aria-label="Back to overview"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              )}
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Medal className="h-4 w-4" />
                </div>
                <div>
                  <h1>Application Results</h1>
                  <p className="text-muted-foreground">
                    {applicationData.jobTitle} at {applicationData.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onNavigateToProfile}
                  className="gap-2"
                  aria-label="Go to profile"
                >
                  <Home className="h-4 w-4" />
                  Dashboard
                </Button>
                {currentView === 'overview' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleViewDataCompliance}
                    className="gap-2"
                    aria-label="Data & Privacy"
                  >
                    <FileText className="h-4 w-4" />
                    Data & Privacy
                  </Button>
                )}
              </nav>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={onLogout} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Status Badge */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center gap-3">
            <Badge className={getStatusColor(applicationData.status)}>
              <span className="mr-1">{getStatusIcon(applicationData.status)}</span>
              {getStatusText(applicationData.status)}
            </Badge>
            <span className="text-muted-foreground">
              Application ID: {applicationData.id}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              Completed: {new Date(applicationData.dateCompleted).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}