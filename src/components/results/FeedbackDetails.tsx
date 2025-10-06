import { useState } from 'react';
import { ArrowLeft, Download, User, Star, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Separator } from '../ui/separator';

interface FeedbackData {
  id: number;
  interviewerName: string;
  interviewerRole: string;
  round: string;
  feedbackSummary: string;
  skillRating: number;
  strengths: string;
  improvements: string;
}

interface ApplicationData {
  id: string;
  jobTitle: string;
  company: string;
  status: 'selected' | 'rejected' | 'on-hold';
}

interface FeedbackDetailsProps {
  feedbackData: FeedbackData[];
  applicationData: ApplicationData;
  onBack: () => void;
  onDownloadFeedback: () => void;
}

export function FeedbackDetails({ 
  feedbackData, 
  applicationData, 
  onBack, 
  onDownloadFeedback 
}: FeedbackDetailsProps) {
  const [openCards, setOpenCards] = useState<number[]>([]);

  const toggleCard = (cardId: number) => {
    setOpenCards(prev => 
      prev.includes(cardId) 
        ? prev.filter(id => id !== cardId)
        : [...prev, cardId]
    );
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating 
            ? 'fill-yellow-400 text-yellow-400' 
            : 'text-muted-foreground'
        }`}
      />
    ));
  };

  const averageRating = feedbackData.reduce((sum, feedback) => sum + feedback.skillRating, 0) / feedbackData.length;

  const getOverallDecision = () => {
    switch (applicationData.status) {
      case 'selected':
        return { text: 'Selected', color: 'bg-success text-success-foreground' };
      case 'rejected':
        return { text: 'Rejected', color: 'bg-destructive text-destructive-foreground' };
      case 'on-hold':
        return { text: 'On Hold', color: 'bg-muted text-muted-foreground' };
      default:
        return { text: 'Pending', color: 'bg-muted text-muted-foreground' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h2>Feedback from Interviewers</h2>
            <p className="text-muted-foreground">
              Detailed feedback from your {feedbackData.length} interview rounds
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Overall Rating:
            </div>
            <div className="flex items-center gap-2">
              {renderStars(Math.round(averageRating))}
              <span className="font-medium">{averageRating.toFixed(1)}/5.0</span>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={onDownloadFeedback}
            className="gap-2"
            aria-label="Download feedback as PDF"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Feedback Cards */}
      <div className="space-y-4">
        {feedbackData.map((feedback, index) => (
          <Card key={feedback.id} className="overflow-hidden">
            <Collapsible 
              open={openCards.includes(feedback.id)}
              onOpenChange={() => toggleCard(feedback.id)}
            >
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                        <User className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <CardTitle className="flex items-center gap-3">
                          {feedback.interviewerName}
                          <Badge variant="outline">{feedback.round}</Badge>
                        </CardTitle>
                        <CardDescription>{feedback.interviewerRole}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        {renderStars(feedback.skillRating)}
                        <span className="ml-2 text-sm font-medium">{feedback.skillRating}/5</span>
                      </div>
                      {openCards.includes(feedback.id) ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </CardHeader>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <CardContent className="pt-0">
                  <Separator className="mb-6" />
                  
                  <div className="space-y-6">
                    {/* Feedback Summary */}
                    <div>
                      <h4 className="mb-2">Summary</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {feedback.feedbackSummary}
                      </p>
                    </div>

                    {/* Strengths and Improvements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="text-success">Strengths</h4>
                        <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                          <p className="text-sm leading-relaxed">
                            {feedback.strengths}
                          </p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-primary">Areas to Improve</h4>
                        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                          <p className="text-sm leading-relaxed">
                            {feedback.improvements}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>

      {/* Final Remarks Section */}
      <Card>
        <CardHeader>
          <CardTitle>Final Decision</CardTitle>
          <CardDescription>Overall outcome of your application</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground">Overall Decision:</span>
              <Badge className={getOverallDecision().color}>
                {getOverallDecision().text}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              Based on {feedbackData.length} interview rounds
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">{feedbackData.length}</div>
            <div className="text-sm text-muted-foreground">Interview Rounds</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">{averageRating.toFixed(1)}</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">{feedbackData.filter(f => f.skillRating >= 4).length}</div>
            <div className="text-sm text-muted-foreground">Strong Ratings</div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Results
        </Button>
        <Button onClick={onDownloadFeedback} className="gap-2">
          <Download className="h-4 w-4" />
          Download Full Report
        </Button>
      </div>
    </div>
  );
}