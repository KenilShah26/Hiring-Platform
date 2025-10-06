import { useState } from 'react';
import { PersonalInfoStep } from './PersonalInfoStep';
import { EducationStep } from './EducationStep';
import { ExperienceStep } from './ExperienceStep';
import { ResumeUploadStep } from './ResumeUploadStep';

export type ProfileStep = 'personal' | 'education' | 'experience' | 'resume';

interface ProfileSetupLayoutProps {
  onComplete: () => void;
}

export interface ProfileData {
  personal: {
    fullName: string;
    email: string;
    contactNumber: string;
    location: string;
    preferredLanguage: string;
  };
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    yearOfCompletion: string;
  }>;
  experience: Array<{
    id: string;
    company: string;
    role: string;
    fromDate: string;
    toDate: string;
    skills: string[];
  }>;
  resume: {
    file: File | null;
    parsedData: any;
  };
}

export function ProfileSetupLayout({ onComplete }: ProfileSetupLayoutProps) {
  const [currentStep, setCurrentStep] = useState<ProfileStep>('personal');
  const [profileData, setProfileData] = useState<ProfileData>({
    personal: {
      fullName: '',
      email: 'user@example.com', // Pre-filled from auth
      contactNumber: '',
      location: '',
      preferredLanguage: 'English',
    },
    education: [],
    experience: [],
    resume: {
      file: null,
      parsedData: null,
    },
  });

  const steps: ProfileStep[] = ['personal', 'education', 'experience', 'resume'];
  const stepIndex = steps.indexOf(currentStep);

  const updateProfileData = (section: keyof ProfileData, data: any) => {
    setProfileData(prev => ({
      ...prev,
      [section]: data,
    }));
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      setCurrentStep(steps[stepIndex + 1]);
    } else {
      // Final step - complete profile setup
      onComplete();
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setCurrentStep(steps[stepIndex - 1]);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'personal':
        return (
          <PersonalInfoStep
            data={profileData.personal}
            onUpdate={(data) => updateProfileData('personal', data)}
            onNext={handleNext}
            onBack={handleBack}
            isFirstStep={true}
          />
        );
      case 'education':
        return (
          <EducationStep
            data={profileData.education}
            onUpdate={(data) => updateProfileData('education', data)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 'experience':
        return (
          <ExperienceStep
            data={profileData.experience}
            onUpdate={(data) => updateProfileData('experience', data)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 'resume':
        return (
          <ResumeUploadStep
            data={profileData.resume}
            onUpdate={(data) => updateProfileData('resume', data)}
            onNext={handleNext}
            onBack={handleBack}
            isLastStep={true}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {renderStep()}
      </div>
    </div>
  );
}