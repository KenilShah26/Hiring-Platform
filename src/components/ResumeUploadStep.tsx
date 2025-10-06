import { useState, useRef } from 'react';
import { Upload, FileText, Download, Trash2, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Badge } from './ui/badge';
import { ProgressBar } from './ProgressBar';

interface ResumeUploadStepProps {
  data: {
    file: File | null;
    parsedData: any;
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  isLastStep: boolean;
}

export function ResumeUploadStep({ data, onUpdate, onNext, onBack, isLastStep }: ResumeUploadStepProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(data.file);
  const [parsedData, setParsedData] = useState(data.parsedData);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock parsed data structure
  const mockParsedData = {
    skills: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'MongoDB', 'AWS'],
    education: [
      {
        degree: 'Bachelor of Technology',
        institution: 'IIT Delhi',
        year: '2020'
      }
    ],
    experience: [
      {
        company: 'Tech Corp',
        role: 'Software Engineer',
        duration: '2020-2023',
        skills: ['React', 'Node.js', 'MongoDB']
      }
    ]
  };

  const handleFileSelect = (file: File) => {
    if (file.type === 'application/pdf' || file.type === 'application/msword' || 
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      setIsUploading(true);
      setUploadedFile(file);
      
      // Simulate parsing delay
      setTimeout(() => {
        setParsedData(mockParsedData);
        onUpdate({ file, parsedData: mockParsedData });
        setIsUploading(false);
      }, 2000);
    } else {
      alert('Please upload a PDF or DOC file');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setParsedData(null);
    onUpdate({ file: null, parsedData: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    // No validation - allow submission without uploading file
    onNext();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="pb-6">
        <ProgressBar currentStep={4} totalSteps={4} />
        <div className="text-center mt-6">
          <h2 className="text-xl text-gray-900">Upload your resume</h2>
          <p className="text-gray-600 mt-2">We'll automatically parse your details</p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!uploadedFile ? (
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragOver 
                ? 'border-blue-400 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg text-gray-900 mb-2">Drop your resume here</h3>
            <p className="text-gray-600 mb-4">or</p>
            <Button 
              type="button"
              onClick={handleBrowseClick}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Browse Files
            </Button>
            <p className="text-sm text-gray-500 mt-4">
              Supported formats: PDF, DOC, DOCX (Max 10MB)
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileInputChange}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Uploaded File Display */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-gray-900">{uploadedFile.name}</p>
                  <p className="text-sm text-gray-500">{formatFileSize(uploadedFile.size)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {isUploading ? (
                  <div className="text-sm text-blue-600">Processing...</div>
                ) : (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveFile}
                  className="text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Parsed Data Preview */}
            {parsedData && !isUploading && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <p className="text-green-800">
                      Resume parsed successfully! You can edit these details later.
                    </p>
                  </div>
                </div>

                {/* Collapsible Sections */}
                <div className="space-y-3">
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                      <span className="text-gray-900">Skills ({parsedData.skills.length})</span>
                      <span className="text-gray-500">▼</span>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-3 border border-gray-200 rounded-lg mt-1">
                      <div className="flex flex-wrap gap-2">
                        {parsedData.skills.map((skill: string, index: number) => (
                          <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                      <span className="text-gray-900">Education ({parsedData.education.length})</span>
                      <span className="text-gray-500">▼</span>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-3 border border-gray-200 rounded-lg mt-1">
                      {parsedData.education.map((edu: any, index: number) => (
                        <div key={index} className="space-y-1">
                          <p className="text-gray-900">{edu.degree}</p>
                          <p className="text-sm text-gray-600">{edu.institution} • {edu.year}</p>
                        </div>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>

                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                      <span className="text-gray-900">Experience ({parsedData.experience.length})</span>
                      <span className="text-gray-500">▼</span>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-3 border border-gray-200 rounded-lg mt-1">
                      {parsedData.experience.map((exp: any, index: number) => (
                        <div key={index} className="space-y-2 border-b border-gray-200 last:border-b-0 pb-2 last:pb-0">
                          <p className="text-gray-900">{exp.role}</p>
                          <p className="text-sm text-gray-600">{exp.company} • {exp.duration}</p>
                          <div className="flex flex-wrap gap-1">
                            {exp.skills.map((skill: string, skillIndex: number) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            )}
          </div>
        )}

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
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLastStep ? 'Finish' : 'Next'}
          </Button>
        </div>

        <div className="text-center">
          <Button variant="link" className="text-gray-500 hover:text-gray-700">
            Save & Continue Later
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}