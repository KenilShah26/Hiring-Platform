import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthLayout } from './components/AuthLayout';
import { ProfileSetupLayout } from './components/ProfileSetupLayout';
import { ProfileDashboard } from './components/ProfileDashboard';
import { InterviewerDashboard } from './components/InterviewerDashboard';
import { ResumeDemo } from './components/ResumeDemo';
import { JobsLayout } from './components/JobsLayout';
import { TestsLayout } from './components/TestsLayout';
import { InterviewsLayout } from './components/InterviewsLayout';
import { ResultsLayout } from './components/ResultsLayout';
import { Button } from './components/ui/button';
import { Users, Briefcase } from 'lucide-react';

type AppState = 'landing' | 'auth' | 'profile-setup' | 'dashboard' | 'interviewer-dashboard' | 'resume-demo' | 'jobs' | 'tests' | 'interviews' | 'results';
type UserRole = 'candidate' | 'interviewer';

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [userRole, setUserRole] = useState<UserRole>('candidate');

  const handleAuthComplete = () => {
    setCurrentState('profile-setup');
  };

  const handleProfileSetupComplete = () => {
    setCurrentState('dashboard');
  };

  const handleEditProfile = () => {
    setCurrentState('profile-setup');
  };

  const handleLogout = () => {
    setCurrentState('auth');
  };

  const handleNavigateToJobs = () => {
    setCurrentState('jobs');
  };

  const handleNavigateToProfile = () => {
    setCurrentState('dashboard');
  };

  const handleNavigateToTests = () => {
    setCurrentState('tests');
  };

  const handleNavigateToInterviews = () => {
    setCurrentState('interviews');
  };

  const handleNavigateToResults = () => {
    setCurrentState('results');
  };

  const handleSwitchToInterviewer = () => {
    setUserRole('interviewer');
    setCurrentState('interviewer-dashboard');
  };

  const handleSwitchToCandidate = () => {
    setUserRole('candidate');
    setCurrentState('dashboard');
  };

  const handleGetStarted = () => {
    setCurrentState('auth');
  };

  const handleLoginFromLanding = () => {
    setCurrentState('auth');
  };

  const renderCurrentState = () => {
    switch (currentState) {
      case 'landing':
        return (
          <LandingPage 
            onGetStarted={handleGetStarted}
            onLogin={handleLoginFromLanding}
          />
        );
      case 'auth':
        return <AuthLayout onComplete={handleAuthComplete} />;
      case 'profile-setup':
        return <ProfileSetupLayout onComplete={handleProfileSetupComplete} />;
      case 'dashboard':
        return (
          <ProfileDashboard 
            onEditProfile={handleEditProfile}
            onLogout={handleLogout}
            onNavigateToJobs={handleNavigateToJobs}
            onNavigateToTests={handleNavigateToTests}
            onNavigateToInterviews={handleNavigateToInterviews}
            onNavigateToResults={handleNavigateToResults}
          />
        );
      case 'interviewer-dashboard':
        return (
          <InterviewerDashboard 
            onLogout={handleLogout}
          />
        );
      case 'resume-demo':
        return <ResumeDemo />;
      case 'jobs':
        return (
          <JobsLayout 
            onNavigateToProfile={handleNavigateToProfile}
            onLogout={handleLogout}
          />
        );
      case 'tests':
        return (
          <TestsLayout 
            onNavigateToProfile={handleNavigateToProfile}
            onLogout={handleLogout}
          />
        );
      case 'interviews':
        return (
          <InterviewsLayout 
            onNavigateToProfile={handleNavigateToProfile}
            onLogout={handleLogout}
          />
        );
      case 'results':
        return (
          <ResultsLayout 
            onNavigateToProfile={handleNavigateToProfile}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <LandingPage 
            onGetStarted={handleGetStarted}
            onLogin={handleLoginFromLanding}
          />
        );
    }
  };

  return (
    <div className="size-full relative">
      {renderCurrentState()}
      
      {/* Role Switcher - For Demo Purposes */}
      {(currentState === 'dashboard' || currentState === 'interviewer-dashboard') && (
        <div className="fixed bottom-8 right-8 z-[9999]">
          {userRole === 'candidate' ? (
            <Button
              onClick={handleSwitchToInterviewer}
              className="bg-purple-600 hover:bg-purple-700 text-white shadow-2xl h-14 px-6 rounded-xl border-2 border-purple-400"
              size="lg"
            >
              <Users className="h-5 w-5 mr-2" />
              Switch to HR View
            </Button>
          ) : (
            <Button
              onClick={handleSwitchToCandidate}
              className="bg-primary hover:bg-primary/90 text-white shadow-2xl h-14 px-6 rounded-xl border-2 border-blue-400"
              size="lg"
            >
              <Briefcase className="h-5 w-5 mr-2" />
              Switch to Candidate View
            </Button>
          )}
        </div>
      )}
    </div>
  );
}