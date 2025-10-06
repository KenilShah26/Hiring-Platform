import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { AlertTriangle } from 'lucide-react';

interface TestSubmissionModalProps {
  answeredCount: number;
  totalQuestions: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function TestSubmissionModal({ 
  answeredCount, 
  totalQuestions, 
  onConfirm, 
  onCancel 
}: TestSubmissionModalProps) {
  const unansweredCount = totalQuestions - answeredCount;

  return (
    <Dialog open={true} onOpenChange={() => onCancel()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <span>Submit Test?</span>
          </DialogTitle>
          <div className="space-y-3 pt-2 text-muted-foreground text-sm">
            <div>
              You have answered <strong>{answeredCount}</strong> out of <strong>{totalQuestions}</strong> questions.
            </div>
            {unansweredCount > 0 && (
              <div className="text-amber-600">
                <strong>{unansweredCount}</strong> questions remain unanswered.
              </div>
            )}
            <div>
              Once submitted, you cannot change your answers or continue the test.
            </div>
          </div>
        </DialogHeader>
        
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            Continue Test
          </Button>
          <Button
            onClick={onConfirm}
            className="w-full sm:w-auto bg-success hover:bg-success/90"
          >
            Submit Test
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}