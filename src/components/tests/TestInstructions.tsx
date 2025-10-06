import { useState } from 'react';
import { ArrowLeft, CheckCircle, Camera, Mic, Monitor, Volume2, Keyboard, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { TestData } from '../TestsLayout';

interface TestInstructionsProps {
  testData: TestData;
  onBeginTest: () => void;
  onBack: () => void;
}

export function TestInstructions({ testData, onBeginTest, onBack }: TestInstructionsProps) {
  const [agreedToInstructions, setAgreedToInstructions] = useState(false);

  const instructions = [
    {
      icon: <Monitor className="h-5 w-5 text-primary" />,
      title: "Do not switch tabs or applications",
      description: "Any attempt to leave the test window will be detected and logged."
    },
    {
      icon: <Camera className="h-5 w-5 text-primary" />,
      title: "Keep your camera on and visible",
      description: "Your webcam will record throughout the test. Ensure your face is clearly visible."
    },
    {
      icon: <Mic className="h-5 w-5 text-primary" />,
      title: "Microphone will be monitored",
      description: "Audio will be recorded to detect any external assistance or communication."
    },
    {
      icon: <Eye className="h-5 w-5 text-primary" />,
      title: "Only one person should be visible",
      description: "Multiple people in the camera frame will trigger a violation alert."
    },
    {
      icon: <Volume2 className="h-5 w-5 text-primary" />,
      title: "Avoid loud noises or talking",
      description: "Excessive noise may be flagged as suspicious activity."
    },
    {
      icon: <CheckCircle className="h-5 w-5 text-primary" />,
      title: "Answer questions honestly",
      description: "Submit your own work. Any form of cheating will result in disqualification."
    }
  ];

  const accessibilityFeatures = [
    {
      icon: <Keyboard className="h-5 w-5 text-success" />,
      title: "Keyboard Navigation",
      description: "Use Tab to navigate, Enter to select, and arrow keys to move between options."
    },
    {
      icon: <Volume2 className="h-5 w-5 text-success" />,
      title: "Screen Reader Support",
      description: "All content is properly labeled and announced by screen readers."
    },
    {
      icon: <Eye className="h-5 w-5 text-success" />,
      title: "High Contrast Mode",
      description: "Press Ctrl+Alt+H to toggle high contrast mode for better visibility."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h2>Test Instructions</h2>
              <p className="text-muted-foreground">
                Please read and understand all instructions before beginning.
              </p>
            </div>
          </div>

          {/* Test Info */}
          <Card>
            <CardHeader>
              <CardTitle>{testData.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="font-medium">Duration</p>
                  <p className="text-muted-foreground">{testData.duration} minutes</p>
                </div>
                <div>
                  <p className="font-medium">Questions</p>
                  <p className="text-muted-foreground">{testData.totalQuestions} total</p>
                </div>
                <div>
                  <p className="font-medium">Attempts</p>
                  <p className="text-muted-foreground">
                    {testData.attemptsAllowed - testData.attemptsUsed} remaining
                  </p>
                </div>
                <div>
                  <p className="font-medium">Proctoring</p>
                  <p className="text-muted-foreground">
                    {testData.isProctoringEnabled ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Test Rules */}
          <Card>
            <CardHeader>
              <CardTitle>Test Rules & Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {instruction.icon}
                    </div>
                    <div>
                      <h4 className="font-medium">{instruction.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {instruction.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Accessibility Features */}
          <Card>
            <CardHeader>
              <CardTitle>Accessibility Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accessibilityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-medium">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Agreement */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="agree-instructions"
                  checked={agreedToInstructions}
                  onCheckedChange={(checked) => setAgreedToInstructions(checked === true)}
                />
                <div className="space-y-1">
                  <label
                    htmlFor="agree-instructions"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    I have read and understood all the instructions
                  </label>
                  <p className="text-xs text-muted-foreground">
                    By checking this box, you confirm that you understand the test rules and agree to follow them.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={onBack}>
              Go Back
            </Button>
            <Button
              onClick={onBeginTest}
              disabled={!agreedToInstructions}
              className="min-w-32"
            >
              Begin Test
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}