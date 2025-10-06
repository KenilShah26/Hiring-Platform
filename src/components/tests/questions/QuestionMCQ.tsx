import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '../../ui/radio-group';
import { Label } from '../../ui/label';
import { Question } from '../ActiveTestInterface';

interface QuestionMCQProps {
  question: Question;
  onAnswer: (answer: string) => void;
}

export function QuestionMCQ({ question, onAnswer }: QuestionMCQProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

  const handleAnswerChange = (value: string) => {
    setSelectedAnswer(value);
    onAnswer(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">{question.question}</h3>
      </div>
      
      <RadioGroup value={selectedAnswer} onValueChange={handleAnswerChange} className="space-y-4">
        {question.options?.map((option, index) => (
          <div key={index} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
            <RadioGroupItem value={option} id={`option-${index}`} />
            <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
              {option}
            </Label>
          </div>
        ))}
      </RadioGroup>

      {selectedAnswer && (
        <div className="text-sm text-muted-foreground">
          Selected: {selectedAnswer}
        </div>
      )}
    </div>
  );
}