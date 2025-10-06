import { useState } from 'react';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { InterviewData } from '../InterviewsLayout';

interface RescheduleRequestProps {
  interviewData: InterviewData;
  onSubmit: () => void;
  onBack: () => void;
}

export function RescheduleRequest({ interviewData, onSubmit, onBack }: RescheduleRequestProps) {
  const [formData, setFormData] = useState({
    preferredDate: '',
    preferredTime: '',
    reason: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    setIsSubmitted(true);
    setTimeout(() => {
      onSubmit();
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="mx-auto w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
              <Calendar className="h-6 w-6 text-success" />
            </div>
            <div>
              <h3 className="font-medium">Request Submitted</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Your reschedule request has been sent to HR. You'll receive a confirmation email shortly.
              </p>
            </div>
            <Button onClick={onBack} className="w-full">
              Back to Interview Details
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" onClick={onBack} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl">Reschedule Interview</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="text-center space-y-2">
            <h2>Request to Reschedule Interview</h2>
            <p className="text-muted-foreground">
              Current interview: {interviewData.jobTitle} - {interviewData.type}
            </p>
          </div>

          {/* Current Interview Info */}
          <Alert>
            <Calendar className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-1">
                <p className="font-medium">Current Schedule</p>
                <p className="text-sm">
                  {interviewData.scheduledAt.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })} at {interviewData.scheduledAt.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </AlertDescription>
          </Alert>

          {/* Reschedule Form */}
          <Card>
            <CardHeader>
              <CardTitle>New Preferred Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="preferred-date">Preferred Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="preferred-date"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, preferredDate: e.target.value }))}
                        className="pl-10"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferred-time">Preferred Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="preferred-time"
                        type="time"
                        value={formData.preferredTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, preferredTime: e.target.value }))}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Rescheduling (Optional)</Label>
                  <Textarea
                    id="reason"
                    placeholder="Please provide a brief reason for rescheduling..."
                    value={formData.reason}
                    onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                    className="min-h-20"
                  />
                </div>

                <Alert>
                  <AlertDescription>
                    <p className="text-sm">
                      <strong>Note:</strong> Reschedule requests are subject to interviewer availability. 
                      You'll receive a confirmation email within 24 hours.
                    </p>
                  </AlertDescription>
                </Alert>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onBack}
                    className="sm:w-auto"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="sm:flex-1"
                  >
                    Submit Request
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}