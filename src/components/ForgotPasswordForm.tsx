import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';
import { AuthScreen } from './AuthLayout';

interface ForgotPasswordFormProps {
  onNavigate: (screen: AuthScreen) => void;
}

export function ForgotPasswordForm({ onNavigate }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ email?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    console.log('Password reset requested for:', email);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Card className="shadow-lg border-0 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="w-8 h-8 mx-auto mb-4 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white">✓</span>
          </div>
          <h2 className="text-xl text-gray-900">Check Your Email</h2>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              We've sent a reset link to your email if it exists in our system.
            </p>
            <p className="text-sm text-gray-500">
              Please check your inbox and follow the instructions to reset your password.
            </p>
          </div>

          <div className="space-y-3">
            <Button 
              type="button"
              variant="outline"
              className="w-full border-gray-200 text-gray-700 hover:bg-gray-50"
              onClick={() => setIsSubmitted(false)}
            >
              Try Different Email
            </Button>
            
            <Button
              type="button"
              variant="link"
              className="w-full text-blue-600 hover:text-blue-700"
              onClick={() => onNavigate('login')}
            >
              Back to Login
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="text-center pb-6">
        <div className="w-8 h-8 mx-auto mb-4 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white">?</span>
        </div>
        <h2 className="text-xl text-gray-900">Reset Password</h2>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`bg-gray-50 border-gray-200 ${errors.email ? 'border-red-500' : ''}`}
            />
            {errors.email && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.email}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Send Reset Link
          </Button>
        </form>

        <div className="text-center bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-800">
            We'll send a reset link to your email if it exists in our system.
          </p>
        </div>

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