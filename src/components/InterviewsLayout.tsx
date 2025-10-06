import { useState } from 'react';
import { InterviewInvitation } from './interviews/InterviewInvitation';
import { RescheduleRequest } from './interviews/RescheduleRequest';
import { PreJoinCheck } from './interviews/PreJoinCheck';
import { LiveRoom } from './interviews/LiveRoom';
import { NoShow } from './interviews/NoShow';
import { Completion } from './interviews/Completion';
import { FeedbackResult } from './interviews/FeedbackResult';

export type InterviewState = 
  | 'invitation' 
  | 'reschedule'
  | 'pre-join'
  | 'live-room'
  | 'no-show'
  | 'completion'
  | 'feedback';

export interface InterviewData {
  id: string;
  jobTitle: string;
  type: 'Technical' | 'HR' | 'Final';
  scheduledAt: Date;
  duration: number; // in minutes
  mode: 'Online (WebRTC)' | 'Zoom' | 'Google Meet';
  meetingLink?: string;
  interviewers: Array<{
    name: string;
    role: string;
    avatar?: string;
  }>;
  notes: string;
  status: 'scheduled' | 'completed' | 'no-show' | 'rescheduled';
  canReschedule: boolean;
  result?: {
    status: 'selected' | 'rejected' | 'on-hold';
    feedback: string;
    offerLetter?: string;
  };
}

interface InterviewsLayoutProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function InterviewsLayout({ onNavigateToProfile, onLogout }: InterviewsLayoutProps) {
  const [currentState, setCurrentState] = useState<InterviewState>('invitation');
  const [interviewData] = useState<InterviewData>({
    id: '1',
    jobTitle: 'MERN Stack Developer',
    type: 'Technical',
    scheduledAt: new Date(Date.now() + 5 * 60000), // 5 minutes from now (within join window)
    duration: 45,
    mode: 'Online (WebRTC)',
    interviewers: [
      { name: 'Sarah Johnson', role: 'Technical Lead' },
      { name: 'Mike Chen', role: 'Senior Developer' }
    ],
    notes: 'Please join 5 minutes early and ensure a stable connection.',
    status: 'scheduled',
    canReschedule: true,
    result: {
      status: 'selected',
      feedback: 'Great technical skills and problem-solving approach. Strong communication and cultural fit. Recommended for next round.',
      offerLetter: '/offer-letter.pdf'
    }
  });

  const handleJoinInterview = () => {
    setCurrentState('pre-join');
  };

  const handleReschedule = () => {
    setCurrentState('reschedule');
  };

  const handleRescheduleSubmit = () => {
    setCurrentState('invitation');
  };

  const handleSystemCheckComplete = () => {
    setCurrentState('live-room');
  };

  const handleInterviewEnd = () => {
    setCurrentState('completion');
  };

  const handleViewFeedback = () => {
    setCurrentState('feedback');
  };

  const handleNoShow = () => {
    setCurrentState('no-show');
  };

  const handleBack = () => {
    setCurrentState('invitation');
  };

  const renderCurrentState = () => {
    switch (currentState) {
      case 'invitation':
        return (
          <InterviewInvitation
            interviewData={interviewData}
            onJoinInterview={handleJoinInterview}
            onReschedule={handleReschedule}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      case 'reschedule':
        return (
          <RescheduleRequest
            interviewData={interviewData}
            onSubmit={handleRescheduleSubmit}
            onBack={handleBack}
          />
        );
      case 'pre-join':
        return (
          <PreJoinCheck
            interviewData={interviewData}
            onEnterRoom={handleSystemCheckComplete}
            onBack={handleBack}
          />
        );
      case 'live-room':
        return (
          <LiveRoom
            interviewData={interviewData}
            onEnd={handleInterviewEnd}
            onNoShow={handleNoShow}
          />
        );
      case 'no-show':
        return (
          <NoShow
            interviewData={interviewData}
            onNavigateToProfile={onNavigateToProfile}
          />
        );
      case 'completion':
        return (
          <Completion
            interviewData={interviewData}
            onViewFeedback={handleViewFeedback}
            onNavigateToProfile={onNavigateToProfile}
          />
        );
      case 'feedback':
        return (
          <FeedbackResult
            interviewData={interviewData}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      default:
        return (
          <InterviewInvitation
            interviewData={interviewData}
            onJoinInterview={handleJoinInterview}
            onReschedule={handleReschedule}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentState()}
    </div>
  );
}