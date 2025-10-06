import { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Clock, Users, Menu, User, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Avatar, AvatarFallback } from '../ui/avatar';
import type { Job, Application } from '../JobsLayout';

interface JobsBrowseProps {
  jobs: Job[];
  applications: Application[];
  onViewJob: (jobId: string) => void;
  onViewApplications: () => void;
  onNavigateToProfile: () => void;
  onLogout: () => void;
}

export function JobsBrowse({ 
  jobs, 
  applications, 
  onViewJob, 
  onViewApplications, 
  onNavigateToProfile, 
  onLogout 
}: JobsBrowseProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [skillsFilter, setSkillsFilter] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get all unique locations, skills for filter options
  const allLocations = useMemo(() => {
    const locations = jobs.map(job => job.location.split(',')[0]).filter(Boolean);
    return [...new Set(locations)];
  }, [jobs]);

  const allSkills = useMemo(() => {
    const skills = jobs.flatMap(job => job.skills);
    return [...new Set(skills)].sort();
  }, [jobs]);

  // Filter jobs based on search and filters
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = searchTerm === '' || 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesLocation = locationFilter === 'all' || 
        job.location.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesExperience = experienceFilter === 'all' || 
        job.experienceLevel === experienceFilter;

      const matchesSkills = skillsFilter.length === 0 || 
        skillsFilter.some(skill => job.skills.includes(skill));

      return matchesSearch && matchesLocation && matchesExperience && matchesSkills;
    });
  }, [jobs, searchTerm, locationFilter, experienceFilter, skillsFilter]);

  const toggleSkillFilter = (skill: string) => {
    setSkillsFilter(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocationFilter('all');
    setExperienceFilter('all');
    setSkillsFilter([]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const getJobCardBadgeColor = (remote: Job['remote']) => {
    switch (remote) {
      case 'Remote': return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'Hybrid': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'On-site': return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
      default: return '';
    }
  };

  const hasApplied = (jobId: string) => {
    return applications.some(app => app.jobId === jobId);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm">Location</label>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger>
            <SelectValue placeholder="All locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All locations</SelectItem>
            {allLocations.map(location => (
              <SelectItem key={location} value={location}>{location}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm">Experience Level</label>
        <Select value={experienceFilter} onValueChange={setExperienceFilter}>
          <SelectTrigger>
            <SelectValue placeholder="All levels" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            <SelectItem value="Fresher">Fresher</SelectItem>
            <SelectItem value="1-3 years">1-3 years</SelectItem>
            <SelectItem value="3-5 years">3-5 years</SelectItem>
            <SelectItem value="5+ years">5+ years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm">Skills</label>
        <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
          {allSkills.map(skill => (
            <Button
              key={skill}
              variant={skillsFilter.includes(skill) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleSkillFilter(skill)}
              className="justify-start text-xs h-8"
            >
              {skill}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={clearFilters}
          className="flex-1"
        >
          Clear Filters
        </Button>
        <Button 
          size="sm" 
          onClick={() => setIsFilterOpen(false)}
          className="flex-1 md:hidden"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl">JobBoard</h1>
              <nav className="hidden md:flex items-center gap-6">
                <Button variant="ghost" className="text-primary">
                  Browse Jobs
                </Button>
                <Button variant="ghost" onClick={onViewApplications}>
                  My Applications
                  {applications.length > 0 && (
                    <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                      {applications.length}
                    </Badge>
                  )}
                </Button>
              </nav>
            </div>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuItem onClick={onNavigateToProfile}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onViewApplications}>
                  <Users className="mr-2 h-4 w-4" />
                  My Applications
                  {applications.length > 0 && (
                    <Badge variant="secondary" className="ml-auto h-5 w-5 p-0 text-xs">
                      {applications.length}
                    </Badge>
                  )}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <h2>Available Jobs</h2>
          <p className="text-muted-foreground">Find and apply for open positions.</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by role, company, or keyword"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                aria-label="Search jobs"
              />
            </div>
            
            {/* Mobile Filter Button */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="default" className="md:hidden shrink-0">
                  <Filter className="h-4 w-4" />
                  Filters
                  {(locationFilter !== 'all' || experienceFilter !== 'all' || skillsFilter.length > 0) && (
                    <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                      {[
                        locationFilter !== 'all' ? 1 : 0,
                        experienceFilter !== 'all' ? 1 : 0,
                        skillsFilter.length
                      ].reduce((a, b) => a + b, 0)}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filter Jobs</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Filters */}
          <div className="hidden md:grid grid-cols-3 gap-4">
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All locations</SelectItem>
                {allLocations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={experienceFilter} onValueChange={setExperienceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All experience levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All experience levels</SelectItem>
                <SelectItem value="Fresher">Fresher</SelectItem>
                <SelectItem value="1-3 years">1-3 years</SelectItem>
                <SelectItem value="3-5 years">3-5 years</SelectItem>
                <SelectItem value="5+ years">5+ years</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>

          {/* Active Skills Filters */}
          {skillsFilter.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Skills:</span>
              {skillsFilter.map(skill => (
                <Badge 
                  key={skill} 
                  variant="secondary" 
                  className="cursor-pointer"
                  onClick={() => toggleSkillFilter(skill)}
                >
                  {skill} ×
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Job List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map(job => (
            <Card 
              key={job.id} 
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onViewJob(job.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{job.companyLogo || '🏢'}</div>
                    <div>
                      <CardTitle className="line-clamp-1">{job.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{job.company}</p>
                    </div>
                  </div>
                  {hasApplied(job.id) && (
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      Applied
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate">{job.location}</span>
                  </div>
                  <Badge className={getJobCardBadgeColor(job.remote)}>
                    {job.remote}
                  </Badge>
                </div>

                {job.salary && (
                  <p className="text-sm">{job.salary}</p>
                )}

                <div className="flex flex-wrap gap-1">
                  {job.skills.slice(0, 3).map(skill => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {job.skills.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{job.skills.length - 3} more
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{formatDate(job.postedDate)}</span>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewJob(job.id);
                    }}
                    aria-label={`View details for ${job.title} at ${job.company}`}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">🔍</div>
              <h3>No jobs found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or clearing the filters.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}