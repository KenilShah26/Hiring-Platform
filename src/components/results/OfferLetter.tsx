import { useState } from 'react';
import { ArrowLeft, Download, FileText, DollarSign, Calendar, User, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Alert, AlertDescription } from '../ui/alert';
import { Separator } from '../ui/separator';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface OfferData {
  offerId: string;
  jobRole: string;
  joiningDate: string;
  salary: string;
  reportingManager: string;
  terms: string;
  isAccepted: boolean;
  isDeclined: boolean;
}

interface ApplicationData {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  status: 'selected' | 'rejected' | 'on-hold';
}

interface OfferLetterProps {
  offerData: OfferData;
  applicationData: ApplicationData;
  onBack: () => void;
  onAcceptOffer: () => void;
  onDeclineOffer: () => void;
  onDownloadOffer: () => void;
}

export function OfferLetter({
  offerData,
  applicationData,
  onBack,
  onAcceptOffer,
  onDeclineOffer,
  onDownloadOffer
}: OfferLetterProps) {
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [showDeclineDialog, setShowDeclineDialog] = useState(false);

  const isActionTaken = offerData.isAccepted || offerData.isDeclined;

  const getActionDate = () => {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success text-success-foreground">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2>Offer Letter</h2>
            <p className="text-muted-foreground">
              Please review and download your official offer
            </p>
          </div>
        </div>

        {/* Status Alerts */}
        {offerData.isAccepted && (
          <Alert className="border-success bg-success/5">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertDescription className="text-success">
              You've accepted the offer on {getActionDate()}. The HR team will contact you for onboarding.
            </AlertDescription>
          </Alert>
        )}

        {offerData.isDeclined && (
          <Alert className="border-muted bg-muted/5">
            <XCircle className="h-4 w-4 text-muted-foreground" />
            <AlertDescription className="text-muted-foreground">
              You declined this offer on {getActionDate()}. Thank you for your response.
            </AlertDescription>
          </Alert>
        )}
      </div>

      {/* Offer Card */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-muted/30">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden border bg-background">
              <ImageWithFallback 
                src={applicationData.companyLogo}
                alt={`${applicationData.company} logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <CardTitle className="flex items-center gap-3">
                {offerData.jobRole}
                <Badge variant="outline" className="bg-success/10 text-success border-success">
                  Offer Extended
                </Badge>
              </CardTitle>
              <CardDescription>{applicationData.company}</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 p-6">
          {/* Offer ID and Job Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Offer ID:</span>
                <span className="font-medium">{offerData.offerId}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Joining Date:</span>
                <span className="font-medium">
                  {new Date(offerData.joiningDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Annual Salary:</span>
                <span className="font-medium">{offerData.salary}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Reporting Manager:</span>
                <span className="font-medium">{offerData.reportingManager}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Document Preview */}
          <div className="space-y-4">
            <h4>Offer Document Preview</h4>
            <div className="border rounded-lg p-6 bg-muted/20">
              <div className="text-center space-y-4">
                <div className="w-20 h-24 mx-auto bg-background border rounded shadow-sm flex items-center justify-center">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Official Offer Letter</p>
                  <p className="text-sm text-muted-foreground">
                    Complete terms and conditions document
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={onDownloadOffer}
                  className="gap-2"
                  aria-label="Download offer letter PDF"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>

          {/* Terms Summary */}
          <div className="space-y-4">
            <h4>Key Terms</h4>
            <div className="bg-muted/20 rounded-lg p-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {offerData.terms}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          {!isActionTaken && (
            <>
              <Separator />
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertCircle className="h-4 w-4" />
                  <span>Please review the offer carefully before making your decision.</span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <AlertDialog open={showDeclineDialog} onOpenChange={setShowDeclineDialog}>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" className="gap-2">
                        <XCircle className="h-4 w-4" />
                        Decline Offer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Decline Offer</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to decline this offer? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={onDeclineOffer}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Yes, Decline Offer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  <AlertDialog open={showAcceptDialog} onOpenChange={setShowAcceptDialog}>
                    <AlertDialogTrigger asChild>
                      <Button className="gap-2 bg-success text-success-foreground hover:bg-success/90">
                        <CheckCircle2 className="h-4 w-4" />
                        Accept Offer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Accept Offer</AlertDialogTitle>
                        <AlertDialogDescription>
                          By accepting this offer, you agree to the terms and conditions outlined in the offer letter. 
                          The HR team will contact you with onboarding instructions.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={onAcceptOffer}
                          className="bg-success text-success-foreground hover:bg-success/90"
                        >
                          Yes, Accept Offer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Additional Information */}
      {offerData.isAccepted && (
        <Card>
          <CardHeader>
            <CardTitle className="text-success">Next Steps</CardTitle>
            <CardDescription>What happens next after accepting your offer</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mt-0.5">
                  <span className="text-xs font-medium text-success">1</span>
                </div>
                <div>
                  <p className="font-medium">HR Contact</p>
                  <p className="text-sm text-muted-foreground">
                    Our HR team will reach out within 2-3 business days with onboarding details.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mt-0.5">
                  <span className="text-xs font-medium text-success">2</span>
                </div>
                <div>
                  <p className="font-medium">Documentation</p>
                  <p className="text-sm text-muted-foreground">
                    Complete required paperwork and background verification.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mt-0.5">
                  <span className="text-xs font-medium text-success">3</span>
                </div>
                <div>
                  <p className="font-medium">First Day</p>
                  <p className="text-sm text-muted-foreground">
                    Report to the office on {new Date(offerData.joiningDate).toLocaleDateString()} for orientation.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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