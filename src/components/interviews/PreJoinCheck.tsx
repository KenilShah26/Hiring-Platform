import { useState, useEffect } from 'react';
import { Camera, Mic, Wifi, CheckCircle, XCircle, ArrowLeft, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';
import { InterviewData } from '../InterviewsLayout';

interface PreJoinCheckProps {
  interviewData: InterviewData;
  onEnterRoom: () => void;
  onBack: () => void;
}

interface SystemCheck {
  status: 'checking' | 'success' | 'error';
  message: string;
}

export function PreJoinCheck({ interviewData, onEnterRoom, onBack }: PreJoinCheckProps) {
  const [cameraCheck, setCameraCheck] = useState<SystemCheck>({ status: 'checking', message: 'Testing camera...' });
  const [microphoneCheck, setMicrophoneCheck] = useState<SystemCheck>({ status: 'checking', message: 'Testing microphone...' });
  const [internetCheck, setInternetCheck] = useState<SystemCheck>({ status: 'checking', message: 'Testing connection...' });
  const [isVerified, setIsVerified] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    // Simulate system checks - Always pass for demo purposes
    const checkCamera = async () => {
      // Simulate loading time
      setTimeout(() => {
        setCameraCheck({ status: 'success', message: 'Camera working properly' });
        setMicrophoneCheck({ status: 'success', message: 'Microphone working properly' });
      }, 1500);
    };

    const checkInternet = async () => {
      // Simulate loading time and always pass
      setTimeout(() => {
        const simulatedLatency = Math.floor(Math.random() * 50) + 30; // 30-80ms
        setInternetCheck({ status: 'success', message: `Excellent connection (${simulatedLatency}ms latency)` });
      }, 2000);
    };

    checkCamera();
    checkInternet();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const getStatusIcon = (status: SystemCheck['status']) => {
    switch (status) {
      case 'checking':
        return <div className="animate-spin w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-destructive" />;
    }
  };

  const getStatusColor = (status: SystemCheck['status']) => {
    switch (status) {
      case 'checking':
        return 'text-muted-foreground';
      case 'success':
        return 'text-success';
      case 'error':
        return 'text-destructive';
    }
  };

  const allChecksComplete = cameraCheck.status !== 'checking' && microphoneCheck.status !== 'checking' && internetCheck.status !== 'checking';
  const hasErrors = cameraCheck.status === 'error' || microphoneCheck.status === 'error' || internetCheck.status === 'error';
  const canEnterRoom = allChecksComplete && isVerified && !hasErrors;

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
            <h1 className="text-2xl">System Check</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="text-center space-y-2">
            <h2>System Check Before Joining</h2>
            <p className="text-muted-foreground">
              Please verify your setup before entering the interview room
            </p>
            <Badge variant="outline" className="mx-auto">
              {interviewData.jobTitle} - {interviewData.type} Interview
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Camera Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Camera className="h-5 w-5" />
                  <span>Camera Check</span>
                  {getStatusIcon(cameraCheck.status)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden relative">
                  {stream && cameraCheck.status === 'success' ? (
                    <video
                      ref={(video) => {
                        if (video && stream) {
                          video.srcObject = stream;
                          video.play();
                        }
                      }}
                      className="w-full h-full object-cover"
                      muted
                      autoPlay
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <Camera className="h-8 w-8 mx-auto text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          {cameraCheck.status === 'checking' ? 'Initializing camera...' : 
                           cameraCheck.status === 'error' ? 'Camera not available' : 'No preview available'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <p className={`text-sm ${getStatusColor(cameraCheck.status)}`}>
                  {cameraCheck.message}
                </p>
              </CardContent>
            </Card>

            {/* System Checks */}
            <div className="space-y-6">
              {/* Microphone Check */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mic className="h-5 w-5" />
                      <span>Microphone Check</span>
                    </div>
                    {getStatusIcon(microphoneCheck.status)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                        <div className="h-full bg-primary animate-pulse w-3/4"></div>
                      </div>
                      <span className="text-xs text-muted-foreground">Sound detected</span>
                    </div>
                    <p className={`text-sm ${getStatusColor(microphoneCheck.status)}`}>
                      {microphoneCheck.message}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Internet Check */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Wifi className="h-5 w-5" />
                      <span>Internet Check</span>
                    </div>
                    {getStatusIcon(internetCheck.status)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`text-sm ${getStatusColor(internetCheck.status)}`}>
                    {internetCheck.message}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Error Alert */}
          {hasErrors && allChecksComplete && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <p className="font-medium">Setup Issues Detected</p>
                <p className="text-sm">
                  Please resolve the issues above before joining the interview. You may need to:
                </p>
                <ul className="text-sm mt-2 space-y-1 list-disc list-inside">
                  <li>Allow camera and microphone permissions in your browser</li>
                  <li>Check your internet connection</li>
                  <li>Try refreshing the page if issues persist</li>
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {/* Verification Checkbox */}
          {allChecksComplete && !hasErrors && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="setup-verified"
                    checked={isVerified}
                    onCheckedChange={(checked) => setIsVerified(checked as boolean)}
                  />
                  <label htmlFor="setup-verified" className="text-sm font-medium cursor-pointer">
                    I've verified my setup and I'm ready to join the interview
                  </label>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              variant="outline"
              onClick={onBack}
            >
              Back to Details
            </Button>
            
            <Button
              onClick={onEnterRoom}
              disabled={!canEnterRoom}
              className="min-w-48"
            >
              {allChecksComplete ? 
                (hasErrors ? 'Fix Issues First' : 
                 !isVerified ? 'Verify Setup First' : 'Enter Interview Room') : 
                'Running Checks...'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}