import { useState } from 'react';
import { Button } from '../../ui/button';
import { Textarea } from '../../ui/textarea';
import { Badge } from '../../ui/badge';
import { Play, RotateCcw } from 'lucide-react';
import { Question } from '../ActiveTestInterface';

interface QuestionCodingProps {
  question: Question;
  onAnswer: (code: string) => void;
}

export function QuestionCoding({ question, onAnswer }: QuestionCodingProps) {
  const [code, setCode] = useState(question.code || '');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleCodeChange = (value: string) => {
    setCode(value);
    onAnswer(value);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    // Simulate code execution
    setTimeout(() => {
      setOutput('// Code executed successfully\n// This is a simulated output');
      setIsRunning(false);
    }, 2000);
  };

  const handleResetCode = () => {
    setCode(question.code || '');
    setOutput('');
    onAnswer(question.code || '');
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">{question.question}</h3>
        <div className="flex items-center space-x-2 mb-4">
          <Badge variant="outline">{question.language}</Badge>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Code Editor */}
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-muted px-3 py-2 border-b flex justify-between items-center">
            <span className="text-sm font-medium">Code Editor</span>
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetCode}
                disabled={isRunning}
              >
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRunCode}
                disabled={isRunning}
              >
                <Play className="h-4 w-4 mr-1" />
                {isRunning ? 'Running...' : 'Run'}
              </Button>
            </div>
          </div>
          <Textarea
            value={code}
            onChange={(e) => handleCodeChange(e.target.value)}
            className="min-h-[300px] font-mono text-sm border-0 rounded-none resize-none focus-visible:ring-0"
            placeholder="Write your code here..."
          />
        </div>

        {/* Output */}
        {output && (
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted px-3 py-2 border-b">
              <span className="text-sm font-medium">Output</span>
            </div>
            <div className="p-3 bg-black text-green-400 font-mono text-sm min-h-[100px] whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="text-sm text-muted-foreground space-y-1">
          <p>• Write your solution in the code editor above</p>
          <p>• Click "Run" to test your code</p>
          <p>• Your code will be automatically saved as you type</p>
        </div>
      </div>
    </div>
  );
}