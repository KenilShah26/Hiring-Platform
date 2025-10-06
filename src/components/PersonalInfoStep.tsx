import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader } from './ui/card';
import { ProgressBar } from './ProgressBar';

interface PersonalInfoStepProps {
  data: {
    fullName: string;
    email: string;
    contactNumber: string;
    location: string;
    preferredLanguage: string;
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
}

export function PersonalInfoStep({ data, onUpdate, onNext, onBack, isFirstStep }: PersonalInfoStepProps) {
  const [formData, setFormData] = useState(data);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const languages = [
    'English',
    'Hindi',
    'Spanish',
    'French',
    'German',
    'Chinese',
    'Japanese',
    'Portuguese',
    'Russian',
    'Arabic'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation - allow submission without filling fields
    onUpdate(formData);
    onNext();
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="pb-6">
        <ProgressBar currentStep={1} totalSteps={4} />
        <div className="text-center mt-6">
          <h2 className="text-xl text-gray-900">Tell us about yourself</h2>
          <p className="text-gray-600 mt-2">Help us get to know you better</p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-gray-700">Full Name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your name"
              value={formData.fullName}
              onChange={(e) => updateFormData('fullName', e.target.value)}
              className={`bg-gray-50 border-gray-200 ${errors.fullName ? 'border-red-500' : ''}`}
            />
            {errors.fullName && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.fullName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              disabled
              className="bg-gray-100 border-gray-200 text-gray-500"
            />
            <p className="text-sm text-gray-500">This email is linked to your account</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactNumber" className="text-gray-700">Contact Number</Label>
            <Input
              id="contactNumber"
              type="tel"
              placeholder="Enter phone number"
              value={formData.contactNumber}
              onChange={(e) => updateFormData('contactNumber', e.target.value)}
              className={`bg-gray-50 border-gray-200 ${errors.contactNumber ? 'border-red-500' : ''}`}
            />
            {errors.contactNumber && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.contactNumber}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-gray-700">Location</Label>
            <Input
              id="location"
              type="text"
              placeholder="Enter city, country"
              value={formData.location}
              onChange={(e) => updateFormData('location', e.target.value)}
              className={`bg-gray-50 border-gray-200 ${errors.location ? 'border-red-500' : ''}`}
            />
            {errors.location && (
              <p className="text-sm text-red-600" aria-live="polite">{errors.location}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="preferredLanguage" className="text-gray-700">Preferred Language</Label>
            <Select 
              value={formData.preferredLanguage} 
              onValueChange={(value) => updateFormData('preferredLanguage', value)}
            >
              <SelectTrigger className="bg-gray-50 border-gray-200">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((language) => (
                  <SelectItem key={language} value={language}>
                    {language}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-between pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              disabled={isFirstStep}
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