import { useState } from 'react';
import { ArrowLeft, Shield, Download, Trash2, AlertTriangle, FileText, Clock, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';

interface DataComplianceProps {
  onBack: () => void;
  onDataDeletion: () => void;
}

export function DataCompliance({ onBack, onDataDeletion }: DataComplianceProps) {
  const [deletionRequested, setDeletionRequested] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDataDeletion = () => {
    setDeletionRequested(true);
    onDataDeletion();
    setShowDeleteDialog(false);
  };

  const handleDownloadData = () => {
    // Mock download functionality
    console.log('Downloading user data...');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h2>Data Retention & Privacy</h2>
            <p className="text-muted-foreground">
              Manage your personal information and data rights
            </p>
          </div>
        </div>

        {deletionRequested && (
          <Alert className="border-destructive bg-destructive/5">
            <Check className="h-4 w-4 text-destructive" />
            <AlertDescription className="text-destructive">
              Your data deletion request has been submitted. You will be contacted within 7 business days.
            </AlertDescription>
          </Alert>
        )}
      </div>

      {/* Data Retention Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-muted-foreground" />
            Data Retention Policy
          </CardTitle>
          <CardDescription>
            How long we keep your information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="leading-relaxed">
              Your application data will be stored securely for <strong>1 year</strong> from 
              the completion of your application process, unless you choose to delete it earlier. 
              This includes your profile information, resume, interview recordings, and feedback.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="space-y-2">
              <h4>What we store:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Personal profile information</li>
                <li>• Resume and application documents</li>
                <li>• Interview recordings and transcripts</li>
                <li>• Assessment results and feedback</li>
                <li>• Communication history</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4>Security measures:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• End-to-end encryption</li>
                <li>• Access controls and audit logs</li>
                <li>• Regular security assessments</li>
                <li>• GDPR and CCPA compliant</li>
                <li>• SOC 2 Type II certified</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Management Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Download Data Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              Download My Data
            </CardTitle>
            <CardDescription>
              Get a copy of all your stored information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p>
                Download a complete archive of your personal data including profiles, 
                applications, and all associated records in a machine-readable format.
              </p>
            </div>
            
            <div className="space-y-2">
              <Badge variant="outline" className="w-fit">
                Available in JSON format
              </Badge>
              <div className="text-xs text-muted-foreground">
                Estimated file size: 2-5 MB
              </div>
            </div>

            <Button 
              onClick={handleDownloadData} 
              className="w-full gap-2"
              aria-label="Download your personal data"
            >
              <Download className="h-4 w-4" />
              Download Data Archive
            </Button>
          </CardContent>
        </Card>

        {/* Delete Data Card */}
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <Trash2 className="h-5 w-5" />
              Request Data Deletion
            </CardTitle>
            <CardDescription>
              Permanently delete your account and all data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p>
                You can request deletion of your profile and all associated records. 
                This action is <strong>irreversible</strong> and will permanently remove 
                all your data from our systems.
              </p>
            </div>

            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Warning:</strong> This will permanently delete your account, 
                application history, and all associated data. This action cannot be undone.
              </AlertDescription>
            </Alert>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="destructive" 
                  className="w-full gap-2"
                  disabled={deletionRequested}
                  aria-label="Request permanent data deletion"
                >
                  <Trash2 className="h-4 w-4" />
                  {deletionRequested ? 'Deletion Requested' : 'Request Data Deletion'}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Confirm Data Deletion</AlertDialogTitle>
                  <AlertDialogDescription className="space-y-2">
                    <p>
                      This will permanently delete your account and all application data. 
                      Are you sure you want to proceed?
                    </p>
                    <p className="text-sm">
                      <strong>This includes:</strong>
                    </p>
                    <ul className="text-sm space-y-1 ml-4">
                      <li>• Your profile and personal information</li>
                      <li>• All application records and history</li>
                      <li>• Interview recordings and feedback</li>
                      <li>• Assessment results and documents</li>
                      <li>• Communication logs</li>
                    </ul>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDataDeletion}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Yes, Delete Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>

      {/* Legal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-muted-foreground" />
            Your Data Rights
          </CardTitle>
          <CardDescription>
            Understanding your privacy rights and our obligations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4>Your Rights Include:</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• <strong>Right to Access:</strong> View what data we have about you</li>
                <li>• <strong>Right to Rectification:</strong> Correct inaccurate information</li>
                <li>• <strong>Right to Erasure:</strong> Request deletion of your data</li>
                <li>• <strong>Right to Portability:</strong> Export your data</li>
                <li>• <strong>Right to Object:</strong> Opt-out of certain processing</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4>Processing Timelines:</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• <strong>Data Export:</strong> Immediate download</li>
                <li>• <strong>Data Correction:</strong> Within 2 business days</li>
                <li>• <strong>Data Deletion:</strong> Within 7 business days</li>
                <li>• <strong>Privacy Inquiries:</strong> Within 3 business days</li>
                <li>• <strong>Complaint Resolution:</strong> Within 15 business days</li>
              </ul>
            </div>
          </div>

          <div className="bg-muted/20 rounded-lg p-4 mt-4">
            <p className="text-sm">
              <strong>Questions about your data?</strong> Contact our Data Protection Officer at 
              <a href="mailto:privacy@company.com" className="text-primary hover:underline ml-1">
                privacy@company.com
              </a> or use our 
              <a href="#" className="text-primary hover:underline ml-1">
                privacy portal
              </a> for immediate assistance.
            </p>
          </div>
        </CardContent>
      </Card>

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