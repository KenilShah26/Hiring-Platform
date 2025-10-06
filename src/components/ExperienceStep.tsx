import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { ProgressBar } from './ProgressBar';

interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  fromDate: string;
  toDate: string;
  skills: string[];
}

interface ExperienceStepProps {
  data: ExperienceEntry[];
  onUpdate: (data: ExperienceEntry[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ExperienceStep({ data, onUpdate, onNext, onBack }: ExperienceStepProps) {
  const [experienceEntries, setExperienceEntries] = useState<ExperienceEntry[]>(
    data.length > 0 ? data : [{ id: '1', company: '', role: '', fromDate: '', toDate: '', skills: [] }]
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [skillInputs, setSkillInputs] = useState<{ [key: string]: string }>({});

  const suggestedSkills = [
    'React', 'Node.js', 'MongoDB', 'JavaScript', 'TypeScript', 'Python', 'Java',
    'SQL', 'AWS', 'Docker', 'Git', 'REST APIs', 'GraphQL', 'Vue.js', 'Angular',
    'Express.js', 'PostgreSQL', 'Redis', 'Kubernetes', 'Jenkins'
  ];

  const addExperienceEntry = () => {
    const newEntry: ExperienceEntry = {
      id: Date.now().toString(),
      company: '',
      role: '',
      fromDate: '',
      toDate: '',
      skills: [],
    };
    setExperienceEntries(prev => [...prev, newEntry]);
  };

  const removeExperienceEntry = (id: string) => {
    if (experienceEntries.length > 1) {
      setExperienceEntries(prev => prev.filter(entry => entry.id !== id));
    }
  };

  const updateExperienceEntry = (id: string, field: keyof ExperienceEntry, value: string | string[]) => {
    setExperienceEntries(prev =>
      prev.map(entry =>
        entry.id === id ? { ...entry, [field]: value } : entry
      )
    );
  };

  const addSkill = (entryId: string, skill: string) => {
    if (!skill.trim()) return;
    
    const entry = experienceEntries.find(e => e.id === entryId);
    if (entry && !entry.skills.includes(skill.trim())) {
      updateExperienceEntry(entryId, 'skills', [...entry.skills, skill.trim()]);
    }
    setSkillInputs(prev => ({ ...prev, [entryId]: '' }));
  };

  const removeSkill = (entryId: string, skillToRemove: string) => {
    const entry = experienceEntries.find(e => e.id === entryId);
    if (entry) {
      updateExperienceEntry(entryId, 'skills', entry.skills.filter(skill => skill !== skillToRemove));
    }
  };

  const handleSkillKeyPress = (e: React.KeyboardEvent, entryId: string) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(entryId, skillInputs[entryId] || '');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    onUpdate(experienceEntries);
    onNext();
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="pb-6">
        <ProgressBar currentStep={3} totalSteps={4} />
        <div className="text-center mt-6">
          <h2 className="text-xl text-gray-900">Tell us about your experience</h2>
          <p className="text-gray-600 mt-2">Share your professional background</p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {experienceEntries.map((entry, index) => (
            <div key={entry.id} className="space-y-4 p-4 border border-gray-200 rounded-lg relative">
              {experienceEntries.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExperienceEntry(entry.id)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}

              <div className="space-y-2">
                <Label htmlFor={`company-${index}`} className="text-gray-700">Company Name</Label>
                <Input
                  id={`company-${index}`}
                  type="text"
                  placeholder="Enter company"
                  value={entry.company}
                  onChange={(e) => updateExperienceEntry(entry.id, 'company', e.target.value)}
                  className={`bg-gray-50 border-gray-200 ${errors[`company-${index}`] ? 'border-red-500' : ''}`}
                />
                {errors[`company-${index}`] && (
                  <p className="text-sm text-red-600" aria-live="polite">{errors[`company-${index}`]}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor={`role-${index}`} className="text-gray-700">Role/Position</Label>
                <Input
                  id={`role-${index}`}
                  type="text"
                  placeholder="Enter role"
                  value={entry.role}
                  onChange={(e) => updateExperienceEntry(entry.id, 'role', e.target.value)}
                  className={`bg-gray-50 border-gray-200 ${errors[`role-${index}`] ? 'border-red-500' : ''}`}
                />
                {errors[`role-${index}`] && (
                  <p className="text-sm text-red-600" aria-live="polite">{errors[`role-${index}`]}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`fromDate-${index}`} className="text-gray-700">From Date</Label>
                  <Input
                    id={`fromDate-${index}`}
                    type="date"
                    value={entry.fromDate}
                    onChange={(e) => updateExperienceEntry(entry.id, 'fromDate', e.target.value)}
                    className={`bg-gray-50 border-gray-200 ${errors[`fromDate-${index}`] ? 'border-red-500' : ''}`}
                  />
                  {errors[`fromDate-${index}`] && (
                    <p className="text-sm text-red-600" aria-live="polite">{errors[`fromDate-${index}`]}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`toDate-${index}`} className="text-gray-700">To Date</Label>
                  <Input
                    id={`toDate-${index}`}
                    type="date"
                    value={entry.toDate}
                    onChange={(e) => updateExperienceEntry(entry.id, 'toDate', e.target.value)}
                    className={`bg-gray-50 border-gray-200 ${errors[`toDate-${index}`] ? 'border-red-500' : ''}`}
                  />
                  {errors[`toDate-${index}`] && (
                    <p className="text-sm text-red-600" aria-live="polite">{errors[`toDate-${index}`]}</p>
                  )}
                </div>
              </div>

              {errors[`dateRange-${index}`] && (
                <p className="text-sm text-red-600" aria-live="polite">{errors[`dateRange-${index}`]}</p>
              )}

              <div className="space-y-2">
                <Label htmlFor={`skills-${index}`} className="text-gray-700">Skills</Label>
                <Input
                  id={`skills-${index}`}
                  type="text"
                  placeholder="Type skill and press Enter"
                  value={skillInputs[entry.id] || ''}
                  onChange={(e) => setSkillInputs(prev => ({ ...prev, [entry.id]: e.target.value }))}
                  onKeyPress={(e) => handleSkillKeyPress(e, entry.id)}
                  className="bg-gray-50 border-gray-200"
                />
                
                {/* Suggested Skills */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {suggestedSkills
                    .filter(skill => !entry.skills.includes(skill))
                    .slice(0, 6)
                    .map((skill) => (
                      <Button
                        key={skill}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addSkill(entry.id, skill)}
                        className="text-xs border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-300"
                      >
                        + {skill}
                      </Button>
                    ))}
                </div>

                {/* Selected Skills */}
                {entry.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {entry.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 hover:bg-blue-200"
                      >
                        {skill}
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSkill(entry.id, skill)}
                          className="ml-1 h-auto p-0 text-blue-600 hover:text-blue-800"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addExperienceEntry}
            className="w-full border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Another Experience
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