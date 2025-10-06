import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader } from './ui/card';
import { ProgressBar } from './ProgressBar';

interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  yearOfCompletion: string;
}

interface EducationStepProps {
  data: EducationEntry[];
  onUpdate: (data: EducationEntry[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function EducationStep({ data, onUpdate, onNext, onBack }: EducationStepProps) {
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>(
    data.length > 0 ? data : [{ id: '1', degree: '', institution: '', yearOfCompletion: '' }]
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  const addEducationEntry = () => {
    const newEntry: EducationEntry = {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      yearOfCompletion: '',
    };
    setEducationEntries(prev => [...prev, newEntry]);
  };

  const removeEducationEntry = (id: string) => {
    if (educationEntries.length > 1) {
      setEducationEntries(prev => prev.filter(entry => entry.id !== id));
    }
  };

  const updateEducationEntry = (id: string, field: keyof EducationEntry, value: string) => {
    setEducationEntries(prev =>
      prev.map(entry =>
        entry.id === id ? { ...entry, [field]: value } : entry
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    onUpdate(educationEntries);
    onNext();
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="pb-6">
        <ProgressBar currentStep={2} totalSteps={4} />
        <div className="text-center mt-6">
          <h2 className="text-xl text-gray-900">Add your education</h2>
          <p className="text-gray-600 mt-2">Tell us about your educational background</p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {educationEntries.map((entry, index) => (
            <div key={entry.id} className="space-y-4 p-4 border border-gray-200 rounded-lg relative">
              {educationEntries.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEducationEntry(entry.id)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}

              <div className="space-y-2">
                <Label htmlFor={`degree-${index}`} className="text-gray-700">Degree</Label>
                <Input
                  id={`degree-${index}`}
                  type="text"
                  placeholder="B.Tech / MBA / etc."
                  value={entry.degree}
                  onChange={(e) => updateEducationEntry(entry.id, 'degree', e.target.value)}
                  className={`bg-gray-50 border-gray-200 ${errors[`degree-${index}`] ? 'border-red-500' : ''}`}
                />
                {errors[`degree-${index}`] && (
                  <p className="text-sm text-red-600" aria-live="polite">{errors[`degree-${index}`]}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor={`institution-${index}`} className="text-gray-700">Institution</Label>
                <Input
                  id={`institution-${index}`}
                  type="text"
                  placeholder="Enter institution name"
                  value={entry.institution}
                  onChange={(e) => updateEducationEntry(entry.id, 'institution', e.target.value)}
                  className={`bg-gray-50 border-gray-200 ${errors[`institution-${index}`] ? 'border-red-500' : ''}`}
                />
                {errors[`institution-${index}`] && (
                  <p className="text-sm text-red-600" aria-live="polite">{errors[`institution-${index}`]}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor={`year-${index}`} className="text-gray-700">Year of Completion</Label>
                <Select 
                  value={entry.yearOfCompletion} 
                  onValueChange={(value) => updateEducationEntry(entry.id, 'yearOfCompletion', value)}
                >
                  <SelectTrigger className={`bg-gray-50 border-gray-200 ${errors[`year-${index}`] ? 'border-red-500' : ''}`}>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors[`year-${index}`] && (
                  <p className="text-sm text-red-600" aria-live="polite">{errors[`year-${index}`]}</p>
                )}
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addEducationEntry}
            className="w-full border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Another Education
          </Button>

          <div className="flex justify-between pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="border-gray-200 text-gray-700"
            >
              Back
            </Button>
            <Button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Next
            </Button>
          </div>
        </form>

        <div className="text-center">
          <Button variant="link" className="text-gray-500 hover:text-gray-700">
            Save & Continue Later
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}