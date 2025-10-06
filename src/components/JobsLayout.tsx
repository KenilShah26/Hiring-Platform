import { useState } from 'react';
import { JobsBrowse } from './jobs/JobsBrowse';
import { JobDetails } from './jobs/JobDetails';
import { MyApplications } from './jobs/MyApplications';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  remote: 'Remote' | 'Hybrid' | 'On-site';
  skills: string[];
  postedDate: string;
  salary?: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  experienceLevel: 'Fresher' | '1-3 years' | '3-5 years' | '5+ years';
  aboutCompany: string;
  companyLogo?: string;
}

export interface Application {
  id: string;
  jobId: string;
  job: Job;
  appliedDate: string;
  status: 'applied' | 'screening' | 'test-scheduled' | 'test-in-progress' | 'test-passed' | 'test-failed' | 'interview-scheduled' | 'interview-completed' | 'offer' | 'rejected' | 'withdrawn';
  resumeUsed: string;
  timeline: Array<{
    status: Application['status'];
    date: string;
    note?: string;
  }>;
}

type JobsView = 'browse' | 'details' | 'applications';

interface JobsLayoutProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function JobsLayout({ onNavigateToProfile, onLogout }: JobsLayoutProps) {
  const [currentView, setCurrentView] = useState<JobsView>('browse');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  
  // Mock job data
  const [jobs] = useState<Job[]>([
    {
      id: '1',
      title: 'MERN Stack Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      remote: 'Hybrid',
      skills: ['React', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript'],
      postedDate: '2024-01-15',
      salary: '$80,000 - $120,000',
      experienceLevel: '1-3 years',
      description: 'Join our dynamic team as a MERN Stack Developer and help build cutting-edge web applications.',
      responsibilities: [
        'Develop and maintain web applications using MERN stack',
        'Collaborate with cross-functional teams to define and implement features',
        'Write clean, maintainable, and efficient code',
        'Participate in code reviews and maintain high code quality standards'
      ],
      requirements: [
        '2+ years of experience with React and Node.js',
        'Strong understanding of MongoDB and Express.js',
        'Experience with TypeScript',
        'Knowledge of RESTful APIs and database design'
      ],
      aboutCompany: 'TechCorp Inc. is a leading technology company focused on innovative web solutions.',
      companyLogo: '🏢'
    },
    {
      id: '2',
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      remote: 'Remote',
      skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Tailwind CSS'],
      postedDate: '2024-01-12',
      salary: '$70,000 - $100,000',
      experienceLevel: 'Fresher',
      description: 'Looking for a passionate Frontend Developer to join our growing startup.',
      responsibilities: [
        'Build responsive user interfaces using React',
        'Implement pixel-perfect designs from Figma',
        'Optimize applications for maximum speed and scalability',
        'Collaborate with designers and backend developers'
      ],
      requirements: [
        'Strong proficiency in React and JavaScript',
        'Experience with modern CSS frameworks (Tailwind CSS preferred)',
        'Understanding of responsive design principles',
        'Portfolio demonstrating frontend development skills'
      ],
      aboutCompany: 'StartupXYZ is an innovative startup building the next generation of consumer applications.',
      companyLogo: '🚀'
    },
    {
      id: '3',
      title: 'Full Stack Engineer',
      company: 'DataFlow Systems',
      location: 'Austin, TX',
      type: 'Full-time',
      remote: 'On-site',
      skills: ['Python', 'Django', 'React', 'PostgreSQL', 'AWS'],
      postedDate: '2024-01-10',
      salary: '$90,000 - $130,000',
      experienceLevel: '3-5 years',
      description: 'Senior Full Stack Engineer position for building scalable data processing applications.',
      responsibilities: [
        'Design and implement full-stack web applications',
        'Build and maintain RESTful APIs using Django',
        'Deploy and manage applications on AWS infrastructure',
        'Mentor junior developers and lead technical discussions'
      ],
      requirements: [
        '4+ years of experience with Python and Django',
        'Strong React and JavaScript skills',
        'Experience with PostgreSQL and database optimization',
        'AWS certification or equivalent cloud experience'
      ],
      aboutCompany: 'DataFlow Systems specializes in enterprise data solutions and analytics platforms.',
      companyLogo: '📊'
    },
    {
      id: '4',
      title: 'Software Development Intern',
      company: 'InnovateLab',
      location: 'Seattle, WA',
      type: 'Internship',
      remote: 'Hybrid',
      skills: ['JavaScript', 'Python', 'Git', 'APIs'],
      postedDate: '2024-01-08',
      experienceLevel: 'Fresher',
      description: 'Summer internship program for computer science students.',
      responsibilities: [
        'Assist in developing web applications',
        'Write unit tests and documentation',
        'Participate in agile development processes',
        'Learn from experienced developers and contribute to real projects'
      ],
      requirements: [
        'Currently pursuing degree in Computer Science or related field',
        'Basic knowledge of JavaScript and Python',
        'Familiarity with version control (Git)',
        'Strong problem-solving skills and eagerness to learn'
      ],
      aboutCompany: 'InnovateLab is a research and development company focused on emerging technologies.',
      companyLogo: '🔬'
    }
  ]);

  const [applications, setApplications] = useState<Application[]>([]);

  const handleViewJob = (jobId: string) => {
    setSelectedJobId(jobId);
    setCurrentView('details');
  };

  const handleApplyToJob = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    const newApplication: Application = {
      id: `app-${Date.now()}`,
      jobId,
      job,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'applied',
      resumeUsed: 'Software Developer Resume.pdf', // Mock resume name
      timeline: [{
        status: 'applied',
        date: new Date().toISOString().split('T')[0],
        note: 'Application submitted successfully'
      }]
    };

    setApplications(prev => [...prev, newApplication]);
  };

  const handleWithdrawApplication = (applicationId: string) => {
    setApplications(prev => prev.map(app => 
      app.id === applicationId 
        ? {
            ...app,
            status: 'withdrawn' as const,
            timeline: [...app.timeline, {
              status: 'withdrawn' as const,
              date: new Date().toISOString().split('T')[0],
              note: 'Application withdrawn by candidate'
            }]
          }
        : app
    ));
  };

  const handleBackToBrowse = () => {
    setCurrentView('browse');
    setSelectedJobId(null);
  };

  const handleViewApplications = () => {
    setCurrentView('applications');
  };

  const selectedJob = selectedJobId ? jobs.find(job => job.id === selectedJobId) : null;

  const renderCurrentView = () => {
    switch (currentView) {
      case 'browse':
        return (
          <JobsBrowse
            jobs={jobs}
            applications={applications}
            onViewJob={handleViewJob}
            onViewApplications={handleViewApplications}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      case 'details':
        return selectedJob ? (
          <JobDetails
            job={selectedJob}
            hasApplied={applications.some(app => app.jobId === selectedJob.id)}
            onApply={() => handleApplyToJob(selectedJob.id)}
            onBack={handleBackToBrowse}
            onViewApplications={handleViewApplications}
          />
        ) : null;
      case 'applications':
        return (
          <MyApplications
            applications={applications}
            onWithdraw={handleWithdrawApplication}
            onViewJob={handleViewJob}
            onBackToBrowse={handleBackToBrowse}
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentView()}
    </div>
  );
}