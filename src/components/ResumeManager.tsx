import { useState } from 'react';
import { ResumeUpload } from './resume/ResumeUpload';
import { ResumeParsing } from './resume/ResumeParsing';
import { ResumeLibrary } from './resume/ResumeLibrary';

type ResumeManagerState = 'library' | 'upload' | 'parsing' | 'error';

export interface Resume {
  id: string;
  name: string;
  size: number;
  uploadDate: Date;
  file: File;
  parsedData?: ParsedResumeData;
  status: 'uploaded' | 'parsing' | 'parsed' | 'error';
}

export interface ParsedResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
  };
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    year: string;
  }>;
  experience: Array<{
    id: string;
    company: string;
    role: string;
    duration: string;
    description?: string;
  }>;
  skills: string[];
}

interface ResumeManagerProps {
  onBack?: () => void;
}

export function ResumeManager({ onBack }: ResumeManagerProps) {
  const [currentState, setCurrentState] = useState<ResumeManagerState>('library');
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUploadComplete = (file: File) => {
    const newResume: Resume = {
      id: Date.now().toString(),
      name: file.name,
      size: file.size,
      uploadDate: new Date(),
      file,
      status: 'parsing'
    };

    setCurrentResume(newResume);
    setResumes(prev => [...prev, newResume]);
    setCurrentState('parsing');
  };

  const handleParsingComplete = (parsedData: ParsedResumeData) => {
    if (currentResume) {
      const updatedResume = {
        ...currentResume,
        parsedData,
        status: 'parsed' as const
      };
      
      setCurrentResume(updatedResume);
      setResumes(prev => prev.map(r => r.id === currentResume.id ? updatedResume : r));
      setCurrentState('library');
    }
  };

  const handleParsingError = (errorMessage: string) => {
    if (currentResume) {
      const updatedResume = {
        ...currentResume,
        status: 'error' as const
      };
      
      setCurrentResume(updatedResume);
      setResumes(prev => prev.map(r => r.id === currentResume.id ? updatedResume : r));
      setError(errorMessage);
      setCurrentState('error');
    }
  };

  const handleRetryParsing = () => {
    if (currentResume) {
      setCurrentState('parsing');
      setError(null);
    }
  };

  const handleDeleteResume = (resumeId: string) => {
    setResumes(prev => prev.filter(r => r.id !== resumeId));
  };

  const handleReplaceResume = (resumeId: string, newFile: File) => {
    const existingResume = resumes.find(r => r.id === resumeId);
    if (existingResume) {
      const updatedResume = {
        ...existingResume,
        name: newFile.name,
        size: newFile.size,
        file: newFile,
        status: 'parsing' as const,
        parsedData: undefined
      };
      
      setCurrentResume(updatedResume);
      setResumes(prev => prev.map(r => r.id === resumeId ? updatedResume : r));
      setCurrentState('parsing');
    }
  };

  const handleViewResume = (resume: Resume) => {
    if (resume.parsedData) {
      setCurrentResume(resume);
      setCurrentState('parsing');
    }
  };

  const renderCurrentState = () => {
    switch (currentState) {
      case 'upload':
        return (
          <ResumeUpload
            onUploadComplete={handleUploadComplete}
            onCancel={() => setCurrentState('library')}
            onError={handleParsingError}
          />
        );
      
      case 'parsing':
        return currentResume ? (
          <ResumeParsing
            resume={currentResume}
            onParsingComplete={handleParsingComplete}
            onError={handleParsingError}
            onBack={() => setCurrentState('library')}
          />
        ) : null;
      
      case 'error':
        return (
          <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h2 className="mb-2">Resume Parsing Failed</h2>
              <p className="text-gray-600 mb-6">
                {error || "We couldn't parse your resume. Please check the format or edit manually."}
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setCurrentState('library')}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Back to Library
                </button>
                <button
                  onClick={handleRetryParsing}
                  className="px-4 py-2 bg-[#1E6BF8] text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'library':
      default:
        return (
          <ResumeLibrary
            resumes={resumes}
            onUploadNew={() => setCurrentState('upload')}
            onViewResume={handleViewResume}
            onDeleteResume={handleDeleteResume}
            onReplaceResume={handleReplaceResume}
            onBack={onBack}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentState()}
    </div>
  );
}