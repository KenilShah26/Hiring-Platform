import { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';
import { AuthScreen } from './AuthLayout';

interface EmailVerificationFormProps {
  onNavigate: (screen: AuthScreen) => void;
  onComplete?: () => void;
}

export function EmailVerificationForm({ onNavigate, onComplete }: EmailVerificationFormProps) {
  const [verificationCode, setVerificationCode] = useState('');
  const [cooldownTime, setCooldownTime] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [errors, setErrors] = useState<{ code?: string }>({});
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    if (cooldownTime > 0) {
      const timer = setTimeout(() => {
        setCooldownTime(cooldownTime - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setIsResendDisabled(false);
    }
  }, [cooldownTime]);

  const handleResendEmail = () => {
    // Handle resend email logic
    console.log('Resending verification email');
    setCooldownTime(30);
    setIsResendDisabled(true);
  };

  const handleSubmitCode = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    console.log('Email verified with code:', verificationCode);
    setIsVerified(true);
  };

  if (isVerified) {
    return (
      <Card className="shadow-lg border-0 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="w-8 h-8 mx-auto mb-4 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white">✓</span>
          </div>
          <h2 className="text-xl text-gray-900">Email Verified</h2>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Your email has been successfully verified!
            </p>
            <p className="text-sm text-gray-500">
              You can now access your account.
            </p>
          </div>

          <Button 
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => onComplete?.()}
          >
            Continue to Profile Setup
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="text-center pb-6">
        <div className="w-8 h-8 mx-auto mb-4 bg-blue-600 rounded-lg flex items-center justify-center">
          <Mail className="h-4 w-4 text-white" />
        </div>
        <h2 className="text-xl text-gray-900">Verify Your Email</h2>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center">
            <Mail className="h-8 w-8 text-blue-600" />
          </div>
          <p className="text-gray-600">
            We've sent a verification link to your email. Please verify to continue.
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            type="button"
            variant="outline"
            className={`w-full border-gray-200 text-gray-700 ${
              isResendDisabled 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:bg-gray-50'
            }`}
            onClick={handleResendEmail}
            disabled={isResendDisabled}
          >
            {isResendDisabled 
              ? `Resend Email (${cooldownTime}s)` 
              : 'Resend Email'
            }
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or enter verification code</span>
          </div>
        </div>

        <form onSubmit={handleSubmitCode} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="verificationCode" className="text-gray-700">Verification Code</Label>
            <Input
              id="verificationCode"
              type="text"
              placeholder="Enter 6-digit code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className={`bg-gray-50 border-gray-200 text-center text-lg tracking-wider ${errors.code ? 'border-red-500' : ''}`}
              maxLength={6}
            />
            {errors.code && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.code}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Submit Code
          </Button>
        </form>

        <div className="text-center">
          <Button
            type="button"
            variant="link"
            className="text-blue-600 hover:text-blue-700 p-0 h-auto"
            onClick={() => onNavigate('login')}
          >
            Back to Login
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}