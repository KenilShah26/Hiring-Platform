import { useState } from 'react';
import { 
  User, 
  GraduationCap, 
  FileText, 
  Settings, 
  Edit, 
  Download, 
  Trash2,
  Plus,
  Calendar,
  Briefcase,
  CheckCircle,
  Clock,
  AlertTriangle,
  Upload,
  LogOut,
  Bell,
  Search,
  TrendingUp,
  Target,
  Award,
  Video,
  Mail,
  ChevronRight,
  BarChart3,
  Activity,
  Home
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { ResumeManager } from './ResumeManager';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface ProfileDashboardProps {
  onEditProfile: () => void;
  onLogout: () => void;
  onNavigateToJobs?: () => void;
  onNavigateToTests?: () => void;
  onNavigateToInterviews?: () => void;
  onNavigateToResults?: () => void;
}

type ViewType = 'overview' | 'applications' | 'education' | 'resume' | 'settings';

export function ProfileDashboard({ 
  onEditProfile, 
  onLogout, 
  onNavigateToJobs, 
  onNavigateToTests, 
  onNavigateToInterviews, 
  onNavigateToResults 
}: ProfileDashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>('overview');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showResumeManager, setShowResumeManager] = useState(false);

  // Mock data
  const profileData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    language: 'English',
    avatar: null,
    education: [
      {
        id: '1',
        degree: 'Bachelor of Technology',
        institution: 'IIT Delhi',
        year: '2020'
      },
      {
        id: '2',
        degree: 'Master of Computer Applications',
        institution: 'Delhi University',
        year: '2022'
      }
    ],
    experience: [
      {
        id: '1',
        company: 'Tech Corp',
        role: 'Software Engineer',
        fromDate: '2020-06',
        toDate: '2023-03',
        skills: ['React', 'Node.js', 'MongoDB']
      },
      {
        id: '2',
        company: 'StartupXYZ',
        role: 'Frontend Developer',
        fromDate: '2019-01',
        toDate: '2020-05',
        skills: ['JavaScript', 'Vue.js', 'CSS']
      }
    ],
    applications: [
      {
        id: '1',
        company: 'Google',
        position: 'Senior Software Engineer',
        status: 'interview_scheduled',
        appliedDate: '2024-01-15',
        nextStep: 'Technical Interview',
        nextStepDate: '2024-01-25'
      },
      {
        id: '2',
        company: 'Microsoft',
        position: 'Full Stack Developer',
        status: 'under_review',
        appliedDate: '2024-01-10',
        nextStep: 'Waiting for response',
        nextStepDate: null
      },
      {
        id: '3',
        company: 'Amazon',
        position: 'Software Development Engineer',
        status: 'test_scheduled',
        appliedDate: '2024-01-08',
        nextStep: 'Coding Test',
        nextStepDate: '2024-01-22'
      },
      {
        id: '4',
        company: 'Meta',
        position: 'Frontend Engineer',
        status: 'offer_received',
        appliedDate: '2023-12-20',
        nextStep: 'Review Offer',
        nextStepDate: '2024-01-30'
      },
      {
        id: '5',
        company: 'Apple',
        position: 'iOS Developer',
        status: 'applied',
        appliedDate: '2024-01-05',
        nextStep: 'Resume Review',
        nextStepDate: null
      }
    ],
    stats: {
      applicationsCount: 12,
      testsCompleted: 8,
      interviewsScheduled: 3,
      offers: 1,
      profileCompleteness: 85
    }
  };

  // Activity data
  const recentActivities = [
    { id: 1, type: 'application', text: 'Applied to Google - Senior Software Engineer', time: '2 hours ago', icon: Briefcase },
    { id: 2, type: 'test', text: 'Completed coding test for Amazon', time: '1 day ago', icon: FileText },
    { id: 3, type: 'interview', text: 'Interview scheduled with Microsoft', time: '2 days ago', icon: Video },
    { id: 4, type: 'offer', text: 'Offer received from Meta', time: '3 days ago', icon: Award },
    { id: 5, type: 'profile', text: 'Updated resume', time: '5 days ago', icon: User },
  ];

  // Upcoming events
  const upcomingEvents = [
    { id: 1, title: 'Coding Test - Amazon', date: '2024-01-22', time: '10:00 AM', type: 'test', color: 'bg-blue-500' },
    { id: 2, title: 'Technical Interview - Google', date: '2024-01-25', time: '2:00 PM', type: 'interview', color: 'bg-green-500' },
    { id: 3, title: 'Offer Decision Deadline - Meta', date: '2024-01-30', time: '5:00 PM', type: 'offer', color: 'bg-purple-500' },
  ];

  // Application status distribution
  const statusDistribution = [
    { name: 'Applied', value: 5, color: '#6B7280' },
    { name: 'Under Review', value: 2, color: '#1E6BF8' },
    { name: 'Test Scheduled', value: 2, color: '#F59E0B' },
    { name: 'Interview', value: 2, color: '#16A34A' },
    { name: 'Offer', value: 1, color: '#8B5CF6' },
  ];

  // Weekly activity data
  const weeklyActivity = [
    { day: 'Mon', applications: 2, responses: 1 },
    { day: 'Tue', applications: 1, responses: 0 },
    { day: 'Wed', applications: 3, responses: 2 },
    { day: 'Thu', applications: 1, responses: 1 },
    { day: 'Fri', applications: 2, responses: 1 },
    { day: 'Sat', applications: 0, responses: 0 },
    { day: 'Sun', applications: 1, responses: 0 },
  ];

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'under_review':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'test_scheduled':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'interview_scheduled':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'offer_received':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'applied':
        return 'Applied';
      case 'under_review':
        return 'Under Review';
      case 'test_scheduled':
        return 'Test Scheduled';
      case 'interview_scheduled':
        return 'Interview Scheduled';
      case 'offer_received':
        return 'Offer Received';
      default:
        return 'Unknown';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const SidebarNav = () => (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      {/* User Profile */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={profileData.avatar || undefined} />
            <AvatarFallback className="bg-primary text-white">
              {profileData.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-gray-900 truncate">{profileData.name}</p>
            <p className="text-sm text-muted-foreground truncate">{profileData.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <button
          onClick={() => setCurrentView('overview')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'overview' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Overview</span>
        </button>
        
        <button
          onClick={() => setCurrentView('applications')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'applications' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Briefcase className="h-5 w-5" />
          <span>Applications</span>
        </button>

        <button
          onClick={() => setCurrentView('education')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'education' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <GraduationCap className="h-5 w-5" />
          <span>Education</span>
        </button>

        <button
          onClick={() => setCurrentView('resume')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'resume' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <FileText className="h-5 w-5" />
          <span>Resume</span>
        </button>

        <button
          onClick={() => setCurrentView('settings')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'settings' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </button>

        <Separator className="my-4" />

        {onNavigateToJobs && (
          <button
            onClick={onNavigateToJobs}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Search className="h-5 w-5" />
            <span>Browse Jobs</span>
          </button>
        )}

        {onNavigateToTests && (
          <button
            onClick={onNavigateToTests}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <FileText className="h-5 w-5" />
            <span>Tests</span>
          </button>
        )}

        {onNavigateToInterviews && (
          <button
            onClick={onNavigateToInterviews}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Video className="h-5 w-5" />
            <span>Interviews</span>
          </button>
        )}

        {onNavigateToResults && (
          <button
            onClick={onNavigateToResults}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Award className="h-5 w-5" />
            <span>Results & Offers</span>
          </button>
        )}
      </nav>

      {/* Profile Actions */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <Button
          onClick={onEditProfile}
          variant="outline"
          className="w-full justify-start"
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full justify-start text-destructive hover:text-destructive"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );

  const OverviewView = () => (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Applications</p>
                <h3 className="text-3xl mt-2">{profileData.stats.applicationsCount}</h3>
                <div className="flex items-center mt-2 text-sm text-success">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>+3 this week</span>
                </div>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tests Completed</p>
                <h3 className="text-3xl mt-2">{profileData.stats.testsCompleted}</h3>
                <div className="flex items-center mt-2 text-sm text-success">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>85% pass rate</span>
                </div>
              </div>
              <div className="bg-green-500/10 p-3 rounded-lg">
                <FileText className="h-8 w-8 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Interviews</p>
                <h3 className="text-3xl mt-2">{profileData.stats.interviewsScheduled}</h3>
                <div className="flex items-center mt-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>2 upcoming</span>
                </div>
              </div>
              <div className="bg-yellow-500/10 p-3 rounded-lg">
                <Video className="h-8 w-8 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offers Received</p>
                <h3 className="text-3xl mt-2">{profileData.stats.offers}</h3>
                <div className="flex items-center mt-2 text-sm text-purple-600">
                  <Award className="h-4 w-4 mr-1" />
                  <span>Pending decision</span>
                </div>
              </div>
              <div className="bg-purple-500/10 p-3 rounded-lg">
                <Award className="h-8 w-8 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Status Distribution */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Application Status</CardTitle>
            <CardDescription>Distribution by stage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {statusDistribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Activity Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Applications and responses this week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="applications" fill="#1E6BF8" radius={[8, 8, 0, 0]} />
                <Bar dataKey="responses" fill="#16A34A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-primary" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className={`${event.color} w-1 h-full rounded-full`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{event.title}</p>
                    <div className="flex items-center mt-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{formatDate(event.date)}</span>
                      <Clock className="h-3 w-3 ml-2 mr-1" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
              ))}
              {upcomingEvents.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">No upcoming events</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-4">
                    <div className="bg-gray-100 p-2 rounded-lg">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{activity.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Completeness */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2 text-primary" />
            Profile Completeness
          </CardTitle>
          <CardDescription>Complete your profile to increase your chances</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Overall Progress</span>
                <span className="text-sm">{profileData.stats.profileCompleteness}%</span>
              </div>
              <Progress value={profileData.stats.profileCompleteness} className="h-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                <span className="text-sm">Resume uploaded</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                <span className="text-sm">Skills added</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <span className="text-sm">Add certifications</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const ApplicationsView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>My Applications</h2>
          <p className="text-muted-foreground">Track all your job applications</p>
        </div>
        {onNavigateToJobs && (
          <Button onClick={onNavigateToJobs} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Apply to Jobs
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        {profileData.applications.map((application) => (
          <Card key={application.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3>{application.position}</h3>
                    <Badge className={getStatusBadgeColor(application.status)}>
                      {getStatusText(application.status)}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-3">{application.company}</p>
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>Applied {formatDate(application.appliedDate)}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{application.nextStep}</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const EducationView = () => (
    <div className="space-y-6">
      {/* Education Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Education</CardTitle>
            <CardDescription>Your academic qualifications</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Education
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profileData.education.map((edu) => (
              <div key={edu.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4>{edu.degree}</h4>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mt-1">Class of {edu.year}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Experience Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Work Experience</CardTitle>
            <CardDescription>Your professional experience</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Experience
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profileData.experience.map((exp) => (
              <div key={exp.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4>{exp.role}</h4>
                      <p className="text-muted-foreground">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatDate(exp.fromDate)} - {formatDate(exp.toDate)}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {exp.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const ResumeView = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Resume Management</CardTitle>
            <CardDescription>Manage and update your resumes</CardDescription>
          </div>
          <Button 
            onClick={() => setShowResumeManager(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <FileText className="h-4 w-4 mr-2" />
            Manage Resumes
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-primary/5 rounded-lg border border-primary/20">
              <div className="flex items-center space-x-4">
                <div className="bg-primary p-3 rounded-lg">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4>John_Doe_Resume.pdf</h4>
                  <p className="text-sm text-muted-foreground">Last updated: Jan 15, 2024</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge className="bg-success text-white">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Parsed Successfully
                    </Badge>
                    <Badge variant="outline">Primary Resume</Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowResumeManager(true)}
                >
                  View All
                </Button>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-900">
                    Your resume is automatically parsed and used to populate your profile information. 
                    Keep it updated for the best job matching experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card className="border-2 border-dashed border-gray-300 hover:border-primary hover:bg-gray-50 transition-all cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto text-primary mb-3" />
                  <h4 className="mb-1">Upload New</h4>
                  <p className="text-sm text-muted-foreground">Add another resume</p>
                </CardContent>
              </Card>
              <Card className="border border-gray-200 hover:border-primary hover:bg-gray-50 transition-all cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Edit className="h-8 w-8 mx-auto text-primary mb-3" />
                  <h4 className="mb-1">Edit Details</h4>
                  <p className="text-sm text-muted-foreground">Review parsed data</p>
                </CardContent>
              </Card>
              <Card className="border border-gray-200 hover:border-primary hover:bg-gray-50 transition-all cursor-pointer">
                <CardContent className="p-6 text-center">
                  <FileText className="h-8 w-8 mx-auto text-primary mb-3" />
                  <h4 className="mb-1">View Library</h4>
                  <p className="text-sm text-muted-foreground">Manage all resumes</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const SettingsView = () => (
    <div className="space-y-6">
      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={profileData.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={profileData.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" defaultValue={profileData.phone} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" defaultValue={profileData.location} />
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Change Password */}
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Manage your password and security settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input id="newPassword" type="password" />
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Update Password
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Manage how you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p>Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive updates about your applications</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p>Interview Reminders</p>
              <p className="text-sm text-muted-foreground">Get notified before scheduled interviews</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p>Job Recommendations</p>
              <p className="text-sm text-muted-foreground">Receive personalized job suggestions</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* Account Management */}
      <Card>
        <CardHeader>
          <CardTitle>Account Management</CardTitle>
          <CardDescription>Manage your account data and preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Download className="h-4 w-4 mr-2" />
            Request Data Download
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Mail className="h-4 w-4 mr-2" />
            Request Data Deletion
          </Button>
          
          <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
            <DialogTrigger asChild>
              <Button variant="destructive" className="w-full justify-start">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete Account</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={() => setShowDeleteConfirm(false)}>
                  Delete Account
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <SidebarNav />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h1>
                {currentView === 'overview' && 'Dashboard Overview'}
                {currentView === 'applications' && 'My Applications'}
                {currentView === 'education' && 'Education & Experience'}
                {currentView === 'resume' && 'Resume Management'}
                {currentView === 'settings' && 'Settings'}
              </h1>
              <p className="text-muted-foreground">
                {currentView === 'overview' && 'Welcome back! Here\'s your activity summary'}
                {currentView === 'applications' && 'Track and manage your job applications'}
                {currentView === 'education' && 'Manage your qualifications and experience'}
                {currentView === 'resume' && 'Upload and manage your resumes'}
                {currentView === 'settings' && 'Manage your account settings and preferences'}
              </p>
            </div>
            <Button variant="outline" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-8">
          {currentView === 'overview' && <OverviewView />}
          {currentView === 'applications' && <ApplicationsView />}
          {currentView === 'education' && <EducationView />}
          {currentView === 'resume' && <ResumeView />}
          {currentView === 'settings' && <SettingsView />}
        </div>
      </div>

      {/* Resume Manager Modal */}
      {showResumeManager && (
        <div className="fixed inset-0 z-50">
          <ResumeManager onBack={() => setShowResumeManager(false)} />
        </div>
      )}
    </div>
  );
}
