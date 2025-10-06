import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';
import { Progress } from './ui/progress';
import { AuthScreen } from './AuthLayout';

interface ResetPasswordFormProps {
  onNavigate: (screen: AuthScreen) => void;
}

export function ResetPasswordForm({ onNavigate }: ResetPasswordFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const getPasswordStrengthLabel = (strength: number) => {
    if (strength < 25) return { label: 'Weak', color: 'text-red-600' };
    if (strength < 75) return { label: 'Medium', color: 'text-yellow-600' };
    return { label: 'Strong', color: 'text-green-600' };
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthInfo = getPasswordStrengthLabel(passwordStrength);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    console.log('Password reset successful');
    setIsSubmitted(true);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <Card className="shadow-lg border-0 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="w-8 h-8 mx-auto mb-4 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white">✓</span>
          </div>
          <h2 className="text-xl text-gray-900">Password Reset Successful</h2>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Your password has been successfully reset.
            </p>
            <p className="text-sm text-gray-500">
              You can now log in with your new password.
            </p>
          </div>

          <Button 
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => onNavigate('login')}
          >
            Continue to Login
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="text-center pb-6">
        <div className="w-8 h-8 mx-auto mb-4 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white">🔑</span>
        </div>
        <h2 className="text-xl text-gray-900">Set a New Password</h2>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-700">New Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter new password"
                value={formData.password}
                onChange={(e) => updateFormData('password', e.target.value)}
                className={`bg-gray-50 border-gray-200 pr-10 ${errors.password ? 'border-red-500' : ''}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-400" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-400" />
                )}
              </Button>
            </div>
            {formData.password && (
              <div className="space-y-2">
                <Progress value={passwordStrength} className="h-2" />
                <p className={`text-sm ${strengthInfo.color}`}>
                  Password strength: {strengthInfo.label}
                </p>
              </div>
            )}
            {errors.password && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.password}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-gray-700">Confirm Password</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter new password"
                value={formData.confirmPassword}
                onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                className={`bg-gray-50 border-gray-200 pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-400" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-400" />
                )}
              </Button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.confirmPassword}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Reset Password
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