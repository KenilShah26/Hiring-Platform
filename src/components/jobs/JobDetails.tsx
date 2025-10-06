import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, Users, Bookmark, Building, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Alert, AlertDescription } from '../ui/alert';
import type { Job } from '../JobsLayout';

interface JobDetailsProps {
  job: Job;
  hasApplied: boolean;
  onApply: () => void;
  onBack: () => void;
  onViewApplications: () => void;
}

export function JobDetails({ job, hasApplied, onApply, onBack, onViewApplications }: JobDetailsProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const handleApply = () => {
    onApply();
    setShowSuccessAlert(true);
    setTimeout(() => setShowSuccessAlert(false), 5000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Posted yesterday';
    if (diffDays <= 7) return `Posted ${diffDays} days ago`;
    return `Posted on ${date.toLocaleDateString()}`;
  };

  const getRemoteBadgeColor = (remote: Job['remote']) => {
    switch (remote) {
      case 'Remote': return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'Hybrid': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'On-site': return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
      default: return '';
    }
  };

  const getTypeBadgeColor = (type: Job['type']) => {
    switch (type) {
      case 'Full-time': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'Part-time': return 'bg-purple-100 text-purple-800 hover:bg-purple-100';
      case 'Internship': return 'bg-orange-100 text-orange-800 hover:bg-orange-100';
      case 'Contract': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack} aria-label="Go back to job listings">
              <ArrowLeft className="h-4 w-4" />
              Back to Jobs
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Success Alert */}
        {showSuccessAlert && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Application submitted successfully! You can track its progress in{' '}
              <Button variant="link" className="p-0 h-auto text-green-800 underline" onClick={onViewApplications}>
                My Applications
              </Button>
              .
            </AlertDescription>
          </Alert>
        )}

        {/* Job Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{job.companyLogo || '🏢'}</div>
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                  <div className="flex items-center gap-2 text-lg text-muted-foreground mb-3">
                    <Building className="h-4 w-4" />
                    <span>{job.company}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatDate(job.postedDate)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{job.experienceLevel}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {hasApplied && (
                <Badge variant="outline" className="text-green-600 border-green-600 self-start">
                  Applied
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <Badge className={getTypeBadgeColor(job.type)}>
                {job.type}
              </Badge>
              <Badge className={getRemoteBadgeColor(job.remote)}>
                {job.remote}
              </Badge>
              {job.salary && (
                <Badge variant="secondary">{job.salary}</Badge>
              )}
            </div>
          </CardHeader>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            {/* About Company */}
            <Card>
              <CardHeader>
                <CardTitle>About {job.company}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {job.aboutCompany}
                </p>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle>Key Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Required Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Section */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {hasApplied ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="text-sm">Application submitted</span>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={onViewApplications}
                      >
                        View My Applications
                      </Button>
                    </div>
                  ) : (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="lg" className="w-full" aria-label={`Apply for ${job.title} at ${job.company}`}>
                          Apply Now
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Confirm Application</AlertDialogTitle>
                          <AlertDialogDescription className="space-y-2">
                            <p>You are applying for <strong>{job.title}</strong> at <strong>{job.company}</strong>.</p>
                            <p>Resume to be used: <strong>Software Developer Resume.pdf</strong></p>
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleApply}>
                            Confirm Apply
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}

                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setIsSaved(!isSaved)}
                  >
                    <Bookmark className={`h-4 w-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                    {isSaved ? 'Saved' : 'Save Job'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Job Details Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground">Employment Type</label>
                    <p>{job.type}</p>
                  </div>
                  <Separator />
                  <div>
                    <label className="text-sm text-muted-foreground">Work Arrangement</label>
                    <p>{job.remote}</p>
                  </div>
                  <Separator />
                  <div>
                    <label className="text-sm text-muted-foreground">Experience Level</label>
                    <p>{job.experienceLevel}</p>
                  </div>
                  {job.salary && (
                    <>
                      <Separator />
                      <div>
                        <label className="text-sm text-muted-foreground">Salary Range</label>
                        <p>{job.salary}</p>
                      </div>
                    </>
                  )}
                  <Separator />
                  <div>
                    <label className="text-sm text-muted-foreground">Location</label>
                    <p>{job.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}