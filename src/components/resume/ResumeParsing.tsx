import { useState, useEffect } from 'react';
import { CheckCircle, Edit3, Plus, X, Loader } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Resume, ParsedResumeData } from '../ResumeManager';

interface ResumeParsingProps {
  resume: Resume;
  onParsingComplete: (parsedData: ParsedResumeData) => void;
  onError: (error: string) => void;
  onBack: () => void;
}

export function ResumeParsing({ resume, onParsingComplete, onError, onBack }: ResumeParsingProps) {
  const [isLoading, setIsLoading] = useState(resume.status === 'parsing');
  const [parsedData, setParsedData] = useState<ParsedResumeData | null>(resume.parsedData || null);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [tempData, setTempData] = useState<any>(null);

  // Mock parsing simulation
  useEffect(() => {
    if (resume.status === 'parsing' && !parsedData) {
      setIsLoading(true);
      
      // Simulate parsing delay
      setTimeout(() => {
        // Mock parsed data
        const mockData: ParsedResumeData = {
          personalInfo: {
            name: 'John Smith',
            email: 'john.smith@email.com',
            phone: '+1 (555) 123-4567'
          },
          education: [
            {
              id: '1',
              degree: 'Bachelor of Computer Science',
              institution: 'University of Technology',
              year: '2020'
            }
          ],
          experience: [
            {
              id: '1',
              company: 'Tech Corporation',
              role: 'Software Engineer',
              duration: '2020 - 2023',
              description: 'Developed web applications using React and Node.js'
            }
          ],
          skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Python', 'AWS']
        };

        setParsedData(mockData);
        setIsLoading(false);
      }, 2000);
    }
  }, [resume, parsedData]);

  const handleEditSection = (section: string) => {
    setEditingSection(section);
    setTempData(parsedData);
  };

  const handleSaveSection = () => {
    if (tempData) {
      setParsedData(tempData);
    }
    setEditingSection(null);
    setTempData(null);
  };

  const handleCancelEdit = () => {
    setEditingSection(null);
    setTempData(null);
  };

  const handlePersonalInfoChange = (field: string, value: string) => {
    if (tempData) {
      setTempData({
        ...tempData,
        personalInfo: {
          ...tempData.personalInfo,
          [field]: value
        }
      });
    }
  };

  const handleAddEducation = () => {
    if (tempData) {
      const newEducation = {
        id: Date.now().toString(),
        degree: '',
        institution: '',
        year: ''
      };
      setTempData({
        ...tempData,
        education: [...tempData.education, newEducation]
      });
    }
  };

  const handleEducationChange = (id: string, field: string, value: string) => {
    if (tempData) {
      setTempData({
        ...tempData,
        education: tempData.education.map((edu: any) =>
          edu.id === id ? { ...edu, [field]: value } : edu
        )
      });
    }
  };

  const handleRemoveEducation = (id: string) => {
    if (tempData) {
      setTempData({
        ...tempData,
        education: tempData.education.filter((edu: any) => edu.id !== id)
      });
    }
  };

  const handleAddExperience = () => {
    if (tempData) {
      const newExperience = {
        id: Date.now().toString(),
        company: '',
        role: '',
        duration: '',
        description: ''
      };
      setTempData({
        ...tempData,
        experience: [...tempData.experience, newExperience]
      });
    }
  };

  const handleExperienceChange = (id: string, field: string, value: string) => {
    if (tempData) {
      setTempData({
        ...tempData,
        experience: tempData.experience.map((exp: any) =>
          exp.id === id ? { ...exp, [field]: value } : exp
        )
      });
    }
  };

  const handleRemoveExperience = (id: string) => {
    if (tempData) {
      setTempData({
        ...tempData,
        experience: tempData.experience.filter((exp: any) => exp.id !== id)
      });
    }
  };

  const handleAddSkill = (skill: string) => {
    if (tempData && skill.trim() && !tempData.skills.includes(skill.trim())) {
      setTempData({
        ...tempData,
        skills: [...tempData.skills, skill.trim()]
      });
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    if (tempData) {
      setTempData({
        ...tempData,
        skills: tempData.skills.filter((skill: string) => skill !== skillToRemove)
      });
    }
  };

  const handleSaveAndContinue = () => {
    if (parsedData) {
      onParsingComplete(parsedData);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-sm border border-gray-200 bg-white">
          <CardContent className="p-12 text-center">
            <Loader className="w-12 h-12 animate-spin text-[#1E6BF8] mx-auto mb-4" />
            <h3 className="mb-2">Parsing Your Resume</h3>
            <p className="text-[#6B7280]">
              We're extracting information from your resume. This will take a moment...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!parsedData) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card className="shadow-sm border border-gray-200 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-2 text-[#16A34A] mb-2">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm">Resume parsed successfully!</span>
          </div>
          <h2 className="mb-2">Review Parsed Resume</h2>
          <p className="text-[#6B7280]">
            We extracted information from your resume. Please review and edit if needed.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Personal Information */}
          <Collapsible>
            <div className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-2 flex-1 justify-between">
                <span className="text-gray-900">Personal Information</span>
                <span className="text-gray-500">▼</span>
              </CollapsibleTrigger>
              <button
                onClick={() => handleEditSection('personal')}
                className="p-1 text-[#1E6BF8] hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                aria-label="Edit personal information"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            <CollapsibleContent className="p-4 border border-gray-200 rounded-lg mt-2">
              {editingSection === 'personal' && tempData ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Name</label>
                      <Input
                        value={tempData.personalInfo.name}
                        onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Email</label>
                      <Input
                        type="email"
                        value={tempData.personalInfo.email}
                        onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Phone</label>
                      <Input
                        value={tempData.personalInfo.phone}
                        onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                        className="border-gray-300"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handleSaveSection}
                      className="bg-[#16A34A] hover:bg-green-600 text-white"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-gray-300"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500">Name</span>
                    <p className="text-gray-900">{parsedData.personalInfo.name}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Email</span>
                    <p className="text-gray-900">{parsedData.personalInfo.email}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Phone</span>
                    <p className="text-gray-900">{parsedData.personalInfo.phone}</p>
                  </div>
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Education */}
          <Collapsible>
            <div className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-2 flex-1 justify-between">
                <span className="text-gray-900">Education ({parsedData.education.length})</span>
                <span className="text-gray-500">▼</span>
              </CollapsibleTrigger>
              <button
                onClick={() => handleEditSection('education')}
                className="p-1 text-[#1E6BF8] hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                aria-label="Edit education"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            <CollapsibleContent className="p-4 border border-gray-200 rounded-lg mt-2">
              {editingSection === 'education' && tempData ? (
                <div className="space-y-4">
                  {tempData.education.map((edu: any, index: number) => (
                    <div key={edu.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-sm text-gray-500">Education {index + 1}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveEducation(edu.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <Input
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => handleEducationChange(edu.id, 'degree', e.target.value)}
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="Institution"
                          value={edu.institution}
                          onChange={(e) => handleEducationChange(edu.id, 'institution', e.target.value)}
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="Year"
                          value={edu.year}
                          onChange={(e) => handleEducationChange(edu.id, 'year', e.target.value)}
                          className="border-gray-300"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleAddEducation}
                      className="border-[#1E6BF8] text-[#1E6BF8] hover:bg-blue-50"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Another Education
                    </Button>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={handleSaveSection}
                      className="bg-[#16A34A] hover:bg-green-600 text-white"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-gray-300"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {parsedData.education.map((edu, index) => (
                    <div key={edu.id} className="border-b border-gray-200 last:border-b-0 pb-3 last:pb-0">
                      <p className="text-gray-900">{edu.degree}</p>
                      <p className="text-sm text-[#6B7280]">{edu.institution} • {edu.year}</p>
                    </div>
                  ))}
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Experience */}
          <Collapsible>
            <div className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-2 flex-1 justify-between">
                <span className="text-gray-900">Experience ({parsedData.experience.length})</span>
                <span className="text-gray-500">▼</span>
              </CollapsibleTrigger>
              <button
                onClick={() => handleEditSection('experience')}
                className="p-1 text-[#1E6BF8] hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                aria-label="Edit experience"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            <CollapsibleContent className="p-4 border border-gray-200 rounded-lg mt-2">
              {editingSection === 'experience' && tempData ? (
                <div className="space-y-4">
                  {tempData.experience.map((exp: any, index: number) => (
                    <div key={exp.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-sm text-gray-500">Experience {index + 1}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveExperience(exp.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                        <Input
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)}
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="Role"
                          value={exp.role}
                          onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)}
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="Duration"
                          value={exp.duration}
                          onChange={(e) => handleExperienceChange(exp.id, 'duration', e.target.value)}
                          className="border-gray-300 md:col-span-2"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleAddExperience}
                      className="border-[#1E6BF8] text-[#1E6BF8] hover:bg-blue-50"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Another Experience
                    </Button>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={handleSaveSection}
                      className="bg-[#16A34A] hover:bg-green-600 text-white"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-gray-300"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {parsedData.experience.map((exp, index) => (
                    <div key={exp.id} className="border-b border-gray-200 last:border-b-0 pb-3 last:pb-0">
                      <p className="text-gray-900">{exp.role}</p>
                      <p className="text-sm text-[#6B7280]">{exp.company} • {exp.duration}</p>
                      {exp.description && (
                        <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Skills */}
          <Collapsible>
            <div className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-2 flex-1 justify-between">
                <span className="text-gray-900">Skills ({parsedData.skills.length})</span>
                <span className="text-gray-500">▼</span>
              </CollapsibleTrigger>
              <button
                onClick={() => handleEditSection('skills')}
                className="p-1 text-[#1E6BF8] hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                aria-label="Edit skills"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            <CollapsibleContent className="p-4 border border-gray-200 rounded-lg mt-2">
              {editingSection === 'skills' && tempData ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {tempData.skills.map((skill: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 flex items-center gap-1"
                      >
                        {skill}
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div>
                    <Input
                      placeholder="Add a skill and press Enter"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSkill(e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                      className="border-gray-300"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handleSaveSection}
                      className="bg-[#16A34A] hover:bg-green-600 text-white"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-gray-300"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {parsedData.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-blue-100 text-blue-800"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>

          <div className="flex justify-between pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Back
            </Button>
            <Button
              onClick={handleSaveAndContinue}
              className="bg-[#1E6BF8] hover:bg-blue-600 text-white"
            >
              Save & Continue
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}