import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle, Camera, Mic, Monitor, Clock, Flag } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { TestData } from '../TestsLayout';
import { QuestionMCQ } from './questions/QuestionMCQ';
import { QuestionCoding } from './questions/QuestionCoding';
import { QuestionAudioVideo } from './questions/QuestionAudioVideo';
import { TestSubmissionModal } from './TestSubmissionModal';
import { ProctoringAlerts } from './ProctoringAlerts';

interface ActiveTestInterfaceProps {
  testData: TestData;
  onSubmitTest: () => void;
  onError: () => void;
}

export interface Question {
  id: number;
  type: 'mcq' | 'coding' | 'audio' | 'video';
  question: string;
  options?: string[];
  code?: string;
  language?: string;
  audioUrl?: string;
  videoUrl?: string;
  answered: boolean;
  flagged: boolean;
}

export function ActiveTestInterface({ testData, onSubmitTest, onError }: ActiveTestInterfaceProps) {
  const [timeRemaining, setTimeRemaining] = useState(testData.duration * 60); // in seconds
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [proctoringStatus, setProctoringStatus] = useState({
    camera: true,
    microphone: true,
    tabActive: true
  });
  const [violations, setViolations] = useState<string[]>([]);

  // Sample questions
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      type: 'mcq',
      question: 'What is the time complexity of binary search?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answered: false,
      flagged: false
    },
    {
      id: 2,
      type: 'coding',
      question: 'Write a function to reverse a string in JavaScript.',
      code: '// Write your solution here\nfunction reverseString(str) {\n  \n}',
      language: 'javascript',
      answered: false,
      flagged: false
    },
    {
      id: 3,
      type: 'mcq',
      question: 'Which of the following is NOT a JavaScript data type?',
      options: ['String', 'Boolean', 'Integer', 'Object'],
      answered: false,
      flagged: false
    },
    // Add more questions as needed
  ]);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Proctoring simulation
  useEffect(() => {
    const proctoringInterval = setInterval(() => {
      // Simulate random proctoring events
      const events = ['tab-switch', 'camera-off', 'multiple-people', 'noise-detected'];
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      
      if (Math.random() < 0.1) { // 10% chance every 5 seconds
        handleProctoringViolation(randomEvent);
      }
    }, 5000);

    return () => clearInterval(proctoringInterval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProctoringViolation = (type: string) => {
    const messages = {
      'tab-switch': 'We detected tab switching. Please return to the test.',
      'camera-off': 'Your camera was turned off. Please enable it to continue.',
      'multiple-people': 'Multiple people detected in frame.',
      'noise-detected': 'Excessive noise detected.'
    };

    const message = messages[type as keyof typeof messages] || 'Proctoring violation detected.';
    setViolations(prev => [...prev, message]);

    // Update proctoring status
    if (type === 'camera-off') {
      setProctoringStatus(prev => ({ ...prev, camera: false }));
    } else if (type === 'tab-switch') {
      setProctoringStatus(prev => ({ ...prev, tabActive: false }));
    }
  };

  const handleQuestionAnswer = (questionId: number, answer: any) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId ? { ...q, answered: true } : q
    ));
  };

  const handleFlagQuestion = (questionId: number) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId ? { ...q, flagged: !q.flagged } : q
    ));
  };

  const handleAutoSubmit = () => {
    onSubmitTest();
  };

  const handleManualSubmit = () => {
    setShowSubmissionModal(true);
  };

  const handleConfirmSubmit = () => {
    setShowSubmissionModal(false);
    onSubmitTest();
  };

  const navigateToQuestion = (index: number) => {
    setCurrentQuestion(index);
  };

  const answeredCount = questions.filter(q => q.answered).length;
  const progressPercentage = (answeredCount / questions.length) * 100;
  const isTimeWarning = timeRemaining <= 300; // Last 5 minutes

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="border-b bg-card shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left - Test Info */}
            <div className="flex items-center space-x-6">
              <h1 className="font-medium">{testData.title}</h1>
              <div className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>

            {/* Center - Timer */}
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              isTimeWarning ? 'bg-destructive text-destructive-foreground animate-pulse' : 'bg-muted'
            }`}>
              <Clock className="h-4 w-4" />
              <span className="font-mono font-medium">
                {formatTime(timeRemaining)}
              </span>
            </div>

            {/* Right - Proctoring Status */}
            {testData.isProctoringEnabled && (
              <div className="flex items-center space-x-3">
                <div className={`flex items-center space-x-1 ${
                  proctoringStatus.camera ? 'text-success' : 'text-destructive'
                }`}>
                  <Camera className="h-4 w-4" />
                  <span className="text-xs">Camera</span>
                </div>
                <div className={`flex items-center space-x-1 ${
                  proctoringStatus.microphone ? 'text-success' : 'text-destructive'
                }`}>
                  <Mic className="h-4 w-4" />
                  <span className="text-xs">Mic</span>
                </div>
                <div className={`flex items-center space-x-1 ${
                  proctoringStatus.tabActive ? 'text-success' : 'text-destructive'
                }`}>
                  <Monitor className="h-4 w-4" />
                  <span className="text-xs">Active</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Question Area */}
            <div className="flex-1">
              <Card>
                <CardContent className="p-6">
                  {/* Progress */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">
                        Progress: {answeredCount} of {questions.length} answered
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleFlagQuestion(questions[currentQuestion].id)}
                        className={questions[currentQuestion].flagged ? 'text-amber-600' : ''}
                      >
                        <Flag className="h-4 w-4 mr-1" />
                        {questions[currentQuestion].flagged ? 'Flagged' : 'Flag'}
                      </Button>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>

                  {/* Question Content */}
                  {questions[currentQuestion].type === 'mcq' && (
                    <QuestionMCQ
                      question={questions[currentQuestion]}
                      onAnswer={(answer) => handleQuestionAnswer(questions[currentQuestion].id, answer)}
                    />
                  )}
                  
                  {questions[currentQuestion].type === 'coding' && (
                    <QuestionCoding
                      question={questions[currentQuestion]}
                      onAnswer={(code) => handleQuestionAnswer(questions[currentQuestion].id, code)}
                    />
                  )}
                  
                  {questions[currentQuestion].type === 'audio' && (
                    <QuestionAudioVideo
                      question={questions[currentQuestion]}
                      onAnswer={(answer) => handleQuestionAnswer(questions[currentQuestion].id, answer)}
                    />
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar - Question Navigator */}
            <div className="w-full lg:w-80">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-medium mb-4">Question Navigator</h3>
                  <div className="grid grid-cols-5 gap-2">
                    {questions.map((question, index) => (
                      <Button
                        key={question.id}
                        variant={index === currentQuestion ? 'default' : 'outline'}
                        size="sm"
                        className={`relative ${
                          question.answered ? 'bg-success hover:bg-success/90 text-success-foreground' :
                          question.flagged ? 'border-amber-500 text-amber-600' : ''
                        }`}
                        onClick={() => navigateToQuestion(index)}
                      >
                        {index + 1}
                        {question.flagged && (
                          <Flag className="h-3 w-3 absolute -top-1 -right-1 text-amber-600" />
                        )}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="mt-4 text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-success rounded"></div>
                      <span>Answered</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 border-2 border-amber-500 rounded"></div>
                      <span>Flagged</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 border-2 border-muted-foreground rounded"></div>
                      <span>Not answered</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <div className="flex space-x-4">
              {currentQuestion === questions.length - 1 ? (
                <Button onClick={handleManualSubmit} className="bg-success hover:bg-success/90">
                  Submit Test
                </Button>
              ) : (
                <Button
                  onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Proctoring Alerts */}
      <ProctoringAlerts violations={violations} onDismiss={setViolations} />

      {/* Submission Modal */}
      {showSubmissionModal && (
        <TestSubmissionModal
          answeredCount={answeredCount}
          totalQuestions={questions.length}
          onConfirm={handleConfirmSubmit}
          onCancel={() => setShowSubmissionModal(false)}
        />
      )}
    </div>
  );
}