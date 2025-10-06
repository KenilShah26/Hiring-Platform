import { useState } from 'react';
import { 
  Users, 
  Calendar,
  FileText, 
  Settings, 
  LogOut,
  Bell,
  Search,
  TrendingUp,
  Award,
  Video,
  ChevronRight,
  Activity,
  Home,
  ClipboardCheck,
  UserCheck,
  Clock,
  CheckCircle,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  BarChart3,
  Filter,
  Download,
  Eye,
  Edit,
  MessageSquare,
  Star,
  ThumbsUp,
  ThumbsDown,
  XCircle,
  Target,
  Zap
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
  Legend,
  Area,
  AreaChart
} from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface InterviewerDashboardProps {
  onLogout: () => void;
}

type ViewType = 'overview' | 'candidates' | 'interviews' | 'applications' | 'analytics' | 'settings';

export function InterviewerDashboard({ onLogout }: InterviewerDashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for interviewer
  const interviewerData = {
    name: 'Sarah Wilson',
    email: 'sarah.wilson@company.com',
    role: 'Senior HR Manager',
    avatar: null,
    stats: {
      totalCandidates: 156,
      interviewsToday: 4,
      pendingReviews: 12,
      activePositions: 8,
      testsToReview: 7,
      offersExtended: 3
    }
  };

  // Upcoming interviews
  const upcomingInterviews = [
    { 
      id: 1, 
      candidateName: 'John Doe', 
      position: 'Senior Software Engineer',
      time: '10:00 AM',
      type: 'Technical',
      status: 'scheduled',
      avatar: null
    },
    { 
      id: 2, 
      candidateName: 'Jane Smith', 
      position: 'Full Stack Developer',
      time: '2:00 PM',
      type: 'HR Round',
      status: 'scheduled',
      avatar: null
    },
    { 
      id: 3, 
      candidateName: 'Mike Johnson', 
      position: 'Frontend Developer',
      time: '4:00 PM',
      type: 'Final Round',
      status: 'scheduled',
      avatar: null
    },
    { 
      id: 4, 
      candidateName: 'Emily Davis', 
      position: 'Backend Developer',
      time: '5:30 PM',
      type: 'Technical',
      status: 'scheduled',
      avatar: null
    },
  ];

  // Recent candidates
  const recentCandidates = [
    {
      id: 1,
      name: 'Alex Turner',
      position: 'Software Engineer',
      status: 'interview_scheduled',
      appliedDate: '2024-01-15',
      score: 85,
      stage: 'Technical Round',
      avatar: null
    },
    {
      id: 2,
      name: 'Maria Garcia',
      position: 'Product Designer',
      status: 'test_completed',
      appliedDate: '2024-01-14',
      score: 92,
      stage: 'Aptitude Test',
      avatar: null
    },
    {
      id: 3,
      name: 'David Chen',
      position: 'Data Scientist',
      status: 'under_review',
      appliedDate: '2024-01-13',
      score: 78,
      stage: 'Resume Review',
      avatar: null
    },
    {
      id: 4,
      name: 'Sarah Johnson',
      position: 'Frontend Developer',
      status: 'offer_extended',
      appliedDate: '2024-01-10',
      score: 95,
      stage: 'Offer',
      avatar: null
    },
    {
      id: 5,
      name: 'Tom Wilson',
      position: 'Backend Developer',
      status: 'rejected',
      appliedDate: '2024-01-09',
      score: 62,
      stage: 'Technical Test',
      avatar: null
    },
  ];

  // Pending reviews
  const pendingReviews = [
    { id: 1, type: 'test', candidateName: 'Robert Brown', position: 'Full Stack Developer', dueDate: 'Today' },
    { id: 2, type: 'interview', candidateName: 'Lisa Anderson', position: 'UI/UX Designer', dueDate: 'Today' },
    { id: 3, type: 'application', candidateName: 'Kevin Martinez', position: 'DevOps Engineer', dueDate: 'Tomorrow' },
  ];

  // Application pipeline data
  const pipelineData = [
    { stage: 'Applied', count: 45, color: '#6B7280' },
    { stage: 'Screening', count: 32, color: '#1E6BF8' },
    { stage: 'Test', count: 24, color: '#F59E0B' },
    { stage: 'Interview', count: 18, color: '#16A34A' },
    { stage: 'Offer', count: 8, color: '#8B5CF6' },
  ];

  // Hiring trends
  const hiringTrends = [
    { month: 'Jan', applications: 120, hires: 8 },
    { month: 'Feb', applications: 145, hires: 12 },
    { month: 'Mar', applications: 168, hires: 15 },
    { month: 'Apr', applications: 152, hires: 10 },
    { month: 'May', applications: 178, hires: 14 },
    { month: 'Jun', applications: 195, hires: 18 },
  ];

  // Position analytics
  const positionAnalytics = [
    { position: 'Software Engineer', applications: 45, interviews: 12, offers: 3 },
    { position: 'Product Designer', applications: 28, interviews: 8, offers: 2 },
    { position: 'Data Scientist', applications: 35, interviews: 10, offers: 2 },
    { position: 'DevOps Engineer', applications: 22, interviews: 6, offers: 1 },
  ];

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'interview_scheduled':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'test_completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'offer_extended':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'interview_scheduled':
        return 'Interview Scheduled';
      case 'test_completed':
        return 'Test Completed';
      case 'under_review':
        return 'Under Review';
      case 'offer_extended':
        return 'Offer Extended';
      case 'rejected':
        return 'Rejected';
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
            <AvatarImage src={interviewerData.avatar || undefined} />
            <AvatarFallback className="bg-primary text-white">
              {interviewerData.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-gray-900 truncate">{interviewerData.name}</p>
            <p className="text-sm text-muted-foreground truncate">{interviewerData.role}</p>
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
          onClick={() => setCurrentView('candidates')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'candidates' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Users className="h-5 w-5" />
          <span>Candidates</span>
          {interviewerData.stats.pendingReviews > 0 && (
            <Badge className="ml-auto bg-destructive text-white">
              {interviewerData.stats.pendingReviews}
            </Badge>
          )}
        </button>

        <button
          onClick={() => setCurrentView('interviews')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'interviews' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Video className="h-5 w-5" />
          <span>Interviews</span>
          {interviewerData.stats.interviewsToday > 0 && (
            <Badge className="ml-auto bg-success text-white">
              {interviewerData.stats.interviewsToday}
            </Badge>
          )}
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
          onClick={() => setCurrentView('analytics')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'analytics' 
              ? 'bg-primary text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <BarChart3 className="h-5 w-5" />
          <span>Analytics</span>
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
      </nav>

      {/* Actions */}
      <div className="p-4 border-t border-gray-200 space-y-2">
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
                <h3 className="text-3xl mt-2">{interviewerData.stats.totalCandidates}</h3>
                <div className="flex items-center mt-2 text-sm text-success">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>+12 this week</span>
                </div>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Interviews Today</p>
                <h3 className="text-3xl mt-2">{interviewerData.stats.interviewsToday}</h3>
                <div className="flex items-center mt-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Next at 10:00 AM</span>
                </div>
              </div>
              <div className="bg-green-500/10 p-3 rounded-lg">
                <Video className="h-8 w-8 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Reviews</p>
                <h3 className="text-3xl mt-2">{interviewerData.stats.pendingReviews}</h3>
                <div className="flex items-center mt-2 text-sm text-yellow-600">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  <span>Action required</span>
                </div>
              </div>
              <div className="bg-yellow-500/10 p-3 rounded-lg">
                <ClipboardCheck className="h-8 w-8 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Positions</p>
                <h3 className="text-3xl mt-2">{interviewerData.stats.activePositions}</h3>
                <div className="flex items-center mt-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4 mr-1" />
                  <span>Currently hiring</span>
                </div>
              </div>
              <div className="bg-blue-500/10 p-3 rounded-lg">
                <Briefcase className="h-8 w-8 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tests to Review</p>
                <h3 className="text-3xl mt-2">{interviewerData.stats.testsToReview}</h3>
                <div className="flex items-center mt-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4 mr-1" />
                  <span>Awaiting feedback</span>
                </div>
              </div>
              <div className="bg-purple-500/10 p-3 rounded-lg">
                <FileText className="h-8 w-8 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-pink-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offers Extended</p>
                <h3 className="text-3xl mt-2">{interviewerData.stats.offersExtended}</h3>
                <div className="flex items-center mt-2 text-sm text-pink-600">
                  <Award className="h-4 w-4 mr-1" />
                  <span>Awaiting response</span>
                </div>
              </div>
              <div className="bg-pink-500/10 p-3 rounded-lg">
                <Award className="h-8 w-8 text-pink-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Pipeline */}
        <Card>
          <CardHeader>
            <CardTitle>Application Pipeline</CardTitle>
            <CardDescription>Current stage distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="stage" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hiring Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Hiring Trends</CardTitle>
            <CardDescription>Applications vs Hires (6 months)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={hiringTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="applications" stackId="1" stroke="#1E6BF8" fill="#1E6BF8" fillOpacity={0.6} />
                <Area type="monotone" dataKey="hires" stackId="2" stroke="#16A34A" fill="#16A34A" fillOpacity={0.8} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Interviews */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-primary" />
              Today's Interviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingInterviews.map((interview) => (
                <div key={interview.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4 flex-1">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={interview.avatar || undefined} />
                      <AvatarFallback className="bg-primary text-white">
                        {interview.candidateName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{interview.candidateName}</p>
                      <p className="text-sm text-muted-foreground truncate">{interview.position}</p>
                    </div>
                    <Badge variant="outline">{interview.type}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{interview.time}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Video className="h-4 w-4 mr-2" />
                    Join
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-yellow-500" />
              Pending Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingReviews.map((review) => {
                const Icon = review.type === 'test' ? FileText : review.type === 'interview' ? Video : UserCheck;
                return (
                  <div key={review.id} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <Icon className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{review.candidateName}</p>
                        <p className="text-xs text-muted-foreground truncate">{review.position}</p>
                        <p className="text-xs text-yellow-700 mt-1">Due: {review.dueDate}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Candidates */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Candidates</CardTitle>
          <CardDescription>Latest applications and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentCandidates.slice(0, 5).map((candidate) => (
              <div key={candidate.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4 flex-1">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={candidate.avatar || undefined} />
                    <AvatarFallback className="bg-primary text-white">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{candidate.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{candidate.position}</p>
                  </div>
                  <Badge className={getStatusBadgeColor(candidate.status)}>
                    {getStatusText(candidate.status)}
                  </Badge>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Target className="h-4 w-4 mr-1" />
                      <span>{candidate.score}%</span>
                    </div>
                    <span>{candidate.stage}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const CandidatesView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Candidate Management</h2>
          <p className="text-muted-foreground">Review and manage all candidates</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search candidates by name, position, or email..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New Applications</SelectItem>
                <SelectItem value="review">Under Review</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="offer">Offer Extended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Candidates List */}
      <div className="grid gap-4">
        {recentCandidates.map((candidate) => (
          <Card key={candidate.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={candidate.avatar || undefined} />
                    <AvatarFallback className="bg-primary text-white">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3>{candidate.name}</h3>
                      <Badge className={getStatusBadgeColor(candidate.status)}>
                        {getStatusText(candidate.status)}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">{candidate.position}</p>
                    <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Applied {formatDate(candidate.appliedDate)}</span>
                      </div>
                      <div className="flex items-center">
                        <Target className="h-4 w-4 mr-1" />
                        <span>Score: {candidate.score}%</span>
                      </div>
                      <div className="flex items-center">
                        <Activity className="h-4 w-4 mr-1" />
                        <span>{candidate.stage}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const InterviewsView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Interview Schedule</h2>
          <p className="text-muted-foreground">Manage and conduct interviews</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule Interview
        </Button>
      </div>

      {/* Interview Tabs */}
      <Tabs defaultValue="today" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white border border-gray-200">
          <TabsTrigger value="today">Today ({upcomingInterviews.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming (8)</TabsTrigger>
          <TabsTrigger value="completed">Completed (24)</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4">
          {upcomingInterviews.map((interview) => (
            <Card key={interview.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={interview.avatar || undefined} />
                      <AvatarFallback className="bg-primary text-white">
                        {interview.candidateName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3>{interview.candidateName}</h3>
                        <Badge variant="outline">{interview.type}</Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{interview.position}</p>
                      <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{interview.time}</span>
                        </div>
                        <div className="flex items-center">
                          <Video className="h-4 w-4 mr-1" />
                          <span>Video Interview</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Reschedule
                    </Button>
                    <Button className="bg-success hover:bg-success/90" size="sm">
                      <Video className="h-4 w-4 mr-2" />
                      Join Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="upcoming">
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">8 interviews scheduled for the coming days</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle className="h-12 w-12 mx-auto text-success mb-4" />
              <p className="text-muted-foreground">24 interviews completed this month</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  const ApplicationsView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Application Pipeline</h2>
          <p className="text-muted-foreground">Track applications through hiring stages</p>
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Position" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Positions</SelectItem>
            <SelectItem value="engineer">Software Engineer</SelectItem>
            <SelectItem value="designer">Product Designer</SelectItem>
            <SelectItem value="data">Data Scientist</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Pipeline Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {pipelineData.map((stage, index) => (
          <Card key={index} className="border-t-4" style={{ borderTopColor: stage.color }}>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">{stage.stage}</p>
                <h3 className="text-2xl" style={{ color: stage.color }}>{stage.count}</h3>
                <Progress value={(stage.count / 45) * 100} className="mt-3 h-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Application Details */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Applications</CardTitle>
          <CardDescription>Latest candidate applications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentCandidates.map((candidate) => (
              <div key={candidate.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4 flex-1">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={candidate.avatar || undefined} />
                    <AvatarFallback className="bg-primary text-white">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{candidate.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{candidate.position}</p>
                  </div>
                  <Badge className={getStatusBadgeColor(candidate.status)}>
                    {getStatusText(candidate.status)}
                  </Badge>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <ThumbsUp className="h-4 w-4 text-success" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ThumbsDown className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const AnalyticsView = () => (
    <div className="space-y-6">
      <div>
        <h2>Analytics & Reports</h2>
        <p className="text-muted-foreground">Insights into your hiring process</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Time to Hire</p>
                <h3 className="text-2xl mt-2">24 days</h3>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <h3 className="text-2xl mt-2">68%</h3>
              </div>
              <Target className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offer Accept Rate</p>
                <h3 className="text-2xl mt-2">85%</h3>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Quality of Hire</p>
                <h3 className="text-2xl mt-2">4.2/5</h3>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Position Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Position Performance</CardTitle>
          <CardDescription>Applications, interviews, and offers by role</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={positionAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="position" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="applications" fill="#1E6BF8" radius={[8, 8, 0, 0]} />
              <Bar dataKey="interviews" fill="#16A34A" radius={[8, 8, 0, 0]} />
              <Bar dataKey="offers" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Hiring Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Hiring Funnel</CardTitle>
            <CardDescription>Conversion rates through stages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Applications Received</span>
                  <span className="text-sm">100%</span>
                </div>
                <Progress value={100} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Screening Passed</span>
                  <span className="text-sm">71%</span>
                </div>
                <Progress value={71} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Test Completed</span>
                  <span className="text-sm">53%</span>
                </div>
                <Progress value={53} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Interview Stage</span>
                  <span className="text-sm">40%</span>
                </div>
                <Progress value={40} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Offer Extended</span>
                  <span className="text-sm">18%</span>
                </div>
                <Progress value={18} className="h-3" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Source Effectiveness</CardTitle>
            <CardDescription>Applications by source</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'LinkedIn', value: 45, color: '#1E6BF8' },
                    { name: 'Job Boards', value: 30, color: '#16A34A' },
                    { name: 'Referrals', value: 15, color: '#F59E0B' },
                    { name: 'Direct', value: 10, color: '#8B5CF6' },
                  ]}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label
                >
                  {[
                    { name: 'LinkedIn', value: 45, color: '#1E6BF8' },
                    { name: 'Job Boards', value: 30, color: '#16A34A' },
                    { name: 'Referrals', value: 15, color: '#F59E0B' },
                    { name: 'Direct', value: 10, color: '#8B5CF6' },
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const SettingsView = () => (
    <div className="space-y-6">
      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Update your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={interviewerData.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={interviewerData.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" defaultValue={interviewerData.role} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input id="department" defaultValue="Human Resources" />
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>Manage how you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p>New Applications</p>
              <p className="text-sm text-muted-foreground">Get notified about new candidate applications</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p>Interview Reminders</p>
              <p className="text-sm text-muted-foreground">Reminders before scheduled interviews</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p>Pending Reviews</p>
              <p className="text-sm text-muted-foreground">Notifications for pending candidate reviews</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p>Weekly Summary</p>
              <p className="text-sm text-muted-foreground">Weekly hiring activity summary</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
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

      {/* Team Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Team & Access</CardTitle>
          <CardDescription>Manage team members and permissions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Users className="h-4 w-4 mr-2" />
            Manage Team Members
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Award className="h-4 w-4 mr-2" />
            Role Permissions
          </Button>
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
                {currentView === 'candidates' && 'Candidate Management'}
                {currentView === 'interviews' && 'Interview Schedule'}
                {currentView === 'applications' && 'Application Pipeline'}
                {currentView === 'analytics' && 'Analytics & Reports'}
                {currentView === 'settings' && 'Settings'}
              </h1>
              <p className="text-muted-foreground">
                {currentView === 'overview' && 'Welcome back! Here\'s your hiring overview'}
                {currentView === 'candidates' && 'Review and manage candidate profiles'}
                {currentView === 'interviews' && 'Manage your interview schedule'}
                {currentView === 'applications' && 'Track applications through your hiring pipeline'}
                {currentView === 'analytics' && 'Insights and metrics for your hiring process'}
                {currentView === 'settings' && 'Manage your account settings and preferences'}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-destructive rounded-full" />
              </Button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-8">
          {currentView === 'overview' && <OverviewView />}
          {currentView === 'candidates' && <CandidatesView />}
          {currentView === 'interviews' && <InterviewsView />}
          {currentView === 'applications' && <ApplicationsView />}
          {currentView === 'analytics' && <AnalyticsView />}
          {currentView === 'settings' && <SettingsView />}
        </div>
      </div>
    </div>
  );
}
