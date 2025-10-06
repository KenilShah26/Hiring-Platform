import { ResumeManager } from './ResumeManager';

export function ResumeDemo() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 p-6 text-center">
        <h1 className="text-2xl text-gray-900 mb-2">Resume Management System</h1>
        <p className="text-[#6B7280]">
          Comprehensive resume upload, parsing, and management with error handling and accessibility features
        </p>
      </div>
      <ResumeManager />
    </div>
  );
}