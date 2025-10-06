import { useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { AlertTriangle, Camera, Monitor, Volume2, Users } from 'lucide-react';

interface ProctoringAlertsProps {
  violations: string[];
  onDismiss: (violations: string[]) => void;
}

export function ProctoringAlerts({ violations, onDismiss }: ProctoringAlertsProps) {
  useEffect(() => {
    if (violations.length > 0) {
      const latestViolation = violations[violations.length - 1];
      
      // Show toast notification
      const getIcon = (message: string) => {
        if (message.includes('camera')) return <Camera className="h-4 w-4" />;
        if (message.includes('tab')) return <Monitor className="h-4 w-4" />;
        if (message.includes('people')) return <Users className="h-4 w-4" />;
        if (message.includes('noise')) return <Volume2 className="h-4 w-4" />;
        return <AlertTriangle className="h-4 w-4" />;
      };

      toast.error(latestViolation, {
        icon: getIcon(latestViolation),
        duration: 5000,
        position: 'top-right',
        style: {
          background: '#fef2f2',
          border: '1px solid #fecaca',
          color: '#dc2626'
        }
      });

      // Auto-dismiss after showing toast
      const timer = setTimeout(() => {
        onDismiss([]);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [violations, onDismiss]);

  return null; // Toast notifications handle the UI
}