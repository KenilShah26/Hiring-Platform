import { useState, useRef } from 'react';
import { FileText, Eye, Trash2, Upload, FolderOpen, Plus, MoreVertical } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Resume } from '../ResumeManager';

interface ResumeLibraryProps {
  resumes: Resume[];
  onUploadNew: () => void;
  onViewResume: (resume: Resume) => void;
  onDeleteResume: (resumeId: string) => void;
  onReplaceResume: (resumeId: string, newFile: File) => void;
  onBack?: () => void;
}

export function ResumeLibrary({ 
  resumes, 
  onUploadNew, 
  onViewResume, 
  onDeleteResume, 
  onReplaceResume,
  onBack 
}: ResumeLibraryProps) {
  const [deleteResumeId, setDeleteResumeId] = useState<string | null>(null);
  const [replaceResumeId, setReplaceResumeId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleReplaceClick = (resumeId: string) => {
    setReplaceResumeId(resumeId);
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0 && replaceResumeId) {
      const file = files[0];
      
      // Validate file type
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (!allowedTypes.includes(file.type)) {
        alert('Unsupported format. Please upload PDF/DOC.');
        return;
      }

      // Validate file size (5MB limit)
      const maxSize = 5 * 1024 * 1024;
      if (file.size > maxSize) {
        alert('File size exceeds 5MB.');
        return;
      }

      onReplaceResume(replaceResumeId, file);
      setReplaceResumeId(null);
    }
  };

  const getStatusColor = (status: Resume['status']) => {
    switch (status) {
      case 'parsed':
        return 'text-[#16A34A] bg-green-50';
      case 'parsing':
        return 'text-[#1E6BF8] bg-blue-50';
      case 'error':
        return 'text-[#DC2626] bg-red-50';
      default:
        return 'text-[#6B7280] bg-gray-50';
    }
  };

  const getStatusText = (status: Resume['status']) => {
    switch (status) {
      case 'parsed':
        return 'Parsed';
      case 'parsing':
        return 'Parsing...';
      case 'error':
        return 'Error';
      default:
        return 'Uploaded';
    }
  };

  // Empty state
  if (resumes.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-sm border border-gray-200 bg-white">
          <CardHeader className="text-center pb-6">
            <h2 className="mb-2">My Resumes</h2>
            <p className="text-[#6B7280]">Manage all your uploaded resumes.</p>
          </CardHeader>
          
          <CardContent className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <FolderOpen className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="mb-2 text-gray-900">No resume uploaded yet</h3>
            <p className="text-[#6B7280] mb-6">
              Upload your first resume to get started with your profile.
            </p>
            <Button
              onClick={onUploadNew}
              className="bg-[#1E6BF8] hover:bg-blue-600 text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Resume
            </Button>
            {onBack && (
              <div className="mt-6">
                <Button
                  variant="outline"
                  onClick={onBack}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Back to Dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Card className="shadow-sm border border-gray-200 bg-white">
        <CardHeader className="flex flex-row items-center justify-between pb-6">
          <div>
            <h2 className="mb-2">My Resumes</h2>
            <p className="text-[#6B7280]">Manage all your uploaded resumes.</p>
          </div>
          <Button
            onClick={onUploadNew}
            className="bg-[#1E6BF8] hover:bg-blue-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Upload New Resume
          </Button>
        </CardHeader>

        <CardContent>
          {/* Desktop Grid View */}
          <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <Card key={resume.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      <div className="flex-shrink-0">
                        <FileText className="w-8 h-8 text-[#1E6BF8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-gray-900 truncate" title={resume.name}>
                          {resume.name}
                        </h3>
                        <p className="text-sm text-[#6B7280]">
                          {formatFileSize(resume.size)}
                        </p>
                      </div>
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="h-8 w-8 p-0 rounded hover:bg-gray-100 flex items-center justify-center">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          onClick={() => onViewResume(resume)}
                          disabled={!resume.parsedData}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleReplaceClick(resume.id)}>
                          <Upload className="w-4 h-4 mr-2" />
                          Replace
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setDeleteResumeId(resume.id)}
                          className="text-[#DC2626] focus:text-[#DC2626]"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#6B7280]">Uploaded</span>
                      <span className="text-gray-900">{formatDate(resume.uploadDate)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#6B7280]">Status</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(resume.status)}`}>
                        {getStatusText(resume.status)}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewResume(resume)}
                      disabled={!resume.parsedData}
                      className="flex-1 border-gray-300"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mobile List View */}
          <div className="md:hidden space-y-4">
            {resumes.map((resume) => (
              <Card key={resume.id} className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      <FileText className="w-6 h-6 text-[#1E6BF8] flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-gray-900 truncate text-sm" title={resume.name}>
                          {resume.name}
                        </h3>
                        <p className="text-xs text-[#6B7280]">
                          {formatFileSize(resume.size)} • {formatDate(resume.uploadDate)}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(resume.status)}`}>
                      {getStatusText(resume.status)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewResume(resume)}
                      disabled={!resume.parsedData}
                      className="flex-1 border-gray-300"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleReplaceClick(resume.id)}
                      className="border-gray-300"
                    >
                      <Upload className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setDeleteResumeId(resume.id)}
                      className="border-red-300 text-[#DC2626] hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {onBack && (
            <div className="flex justify-center mt-8">
              <Button
                variant="outline"
                onClick={onBack}
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Back to Dashboard
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteResumeId} onOpenChange={() => setDeleteResumeId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Resume</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this resume? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteResumeId) {
                  onDeleteResume(deleteResumeId);
                  setDeleteResumeId(null);
                }
              }}
              className="bg-[#DC2626] hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Hidden file input for replace functionality */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Replace resume file"
      />
    </div>
  );
}