import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { ResetPasswordForm } from './ResetPasswordForm';
import { EmailVerificationForm } from './EmailVerificationForm';

export type AuthScreen = 'login' | 'signup' | 'forgot-password' | 'reset-password' | 'email-verification';

interface AuthLayoutProps {
  initialScreen?: AuthScreen;
  onComplete?: () => void;
}

export function AuthLayout({ initialScreen = 'login', onComplete }: AuthLayoutProps) {
  const [currentScreen, setCurrentScreen] = useState<AuthScreen>(initialScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginForm onNavigate={setCurrentScreen} onComplete={onComplete} />;
      case 'signup':
        return <SignupForm onNavigate={setCurrentScreen} />;
      case 'forgot-password':
        return <ForgotPasswordForm onNavigate={setCurrentScreen} />;
      case 'reset-password':
        return <ResetPasswordForm onNavigate={setCurrentScreen} />;
      case 'email-verification':
        return <EmailVerificationForm onNavigate={setCurrentScreen} onComplete={onComplete} />;
      default:
        return <LoginForm onNavigate={setCurrentScreen} onComplete={onComplete} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {renderScreen()}
      </div>
    </div>
  );
}