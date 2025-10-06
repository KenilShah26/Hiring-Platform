import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Sparkles, 
  Shield, 
  Video, 
  BarChart3, 
  FileSearch, 
  Eye, 
  Zap, 
  Users, 
  Clock, 
  Award, 
  Globe, 
  CheckCircle,
  Star,
  ArrowRight,
  ChevronDown,
  Linkedin,
  Twitter,
  Github,
  Mail,
  Phone,
  MapPin,
  Target,
  TrendingUp,
  Search,
  FileText,
  MessageSquare
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = ['home', 'features', 'how-it-works', 'stats', 'screenshots', 'testimonials', 'blog', 'faq'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const features = [
    {
      icon: FileSearch,
      title: 'AI Resume Screening',
      description: 'Automatically parse and analyze resumes using advanced AI algorithms to identify top candidates instantly.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Eye,
      title: 'Advanced Proctoring',
      description: 'Real-time monitoring with webcam, microphone, and activity detection to ensure test integrity.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Video,
      title: 'Live Video Interviews',
      description: 'Seamless WebRTC-powered video interviews with screen sharing and real-time collaboration tools.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reports',
      description: 'Comprehensive insights and data-driven reports to make informed hiring decisions faster.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Apply',
      description: 'Candidates submit applications with resume parsing and profile creation',
      icon: FileText
    },
    {
      number: '02',
      title: 'Test',
      description: 'Take proctored aptitude tests with multiple question types and real-time monitoring',
      icon: Target
    },
    {
      number: '03',
      title: 'Interview',
      description: 'Join live video interviews with code editors and collaborative tools',
      icon: Video
    },
    {
      number: '04',
      title: 'Hire',
      description: 'Receive offers, feedback, and onboarding materials through the platform',
      icon: Award
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Interviews Conducted', icon: Video },
    { value: '500+', label: 'Companies Trust Us', icon: Users },
    { value: '95%', label: 'Faster Hiring Decisions', icon: TrendingUp },
    { value: '15+', label: 'Languages Supported', icon: Globe }
  ];

  const testimonials = [
    {
      quote: 'Reduced our hiring time by 40% and improved candidate quality significantly. The AI screening is a game-changer.',
      author: 'Sarah Johnson',
      role: 'HR Director',
      company: 'TechCorp Inc.',
      avatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTQ4NzM3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5
    },
    {
      quote: 'The proctoring features give us confidence in remote testing. Excellent platform with outstanding support.',
      author: 'Michael Chen',
      role: 'Talent Acquisition Manager',
      company: 'Global Solutions',
      avatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTQ4NzM3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5
    },
    {
      quote: 'Streamlined our entire recruitment process. The analytics help us make data-driven decisions.',
      author: 'Emily Rodriguez',
      role: 'Chief People Officer',
      company: 'Innovation Labs',
      avatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTQ4NzM3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5
    }
  ];

  const blogPosts = [
    {
      title: 'How AI is Transforming Modern Hiring',
      description: 'Discover how artificial intelligence is revolutionizing the recruitment process and helping companies find better talent faster.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTUwNTIwOHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'AI & Technology',
      readTime: '5 min read'
    },
    {
      title: 'Top 5 Tips for Successful Virtual Interviews',
      description: 'Learn best practices for conducting effective remote interviews and creating positive candidate experiences.',
      image: 'https://images.unsplash.com/photo-1758876202789-7f1388c96e01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2aWRlbyUyMGludGVydmlldyUyMHJlbW90ZSUyMHdvcmt8ZW58MXx8fHwxNzU5NTA2MjAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Best Practices',
      readTime: '7 min read'
    },
    {
      title: 'The Future of Remote Work & Hiring',
      description: 'Explore emerging trends in remote work and how technology is shaping the future of talent acquisition.',
      image: 'https://images.unsplash.com/photo-1758518730083-4c12527b6742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTk0MzU2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Future of Work',
      readTime: '6 min read'
    }
  ];

  const faqs = [
    {
      question: 'Is the proctoring system secure and privacy-compliant?',
      answer: 'Yes, our proctoring system is fully GDPR compliant. We use end-to-end encryption for all data, and candidates have full control over their data with options to request data deletion. All monitoring is transparent and candidates are informed before tests begin.'
    },
    {
      question: 'Can candidates request data deletion?',
      answer: 'Absolutely. We provide comprehensive data management tools that allow candidates to download their data, request corrections, or request complete deletion at any time. This is part of our commitment to GDPR and data privacy compliance.'
    },
    {
      question: 'Does the platform work on mobile devices?',
      answer: 'Yes, our platform is fully responsive and works seamlessly on desktop, tablet, and mobile devices. However, for proctored tests and video interviews, we recommend using a desktop or laptop for the best experience.'
    },
    {
      question: 'How do admins manage and schedule interviews?',
      answer: 'Admins have access to a comprehensive dashboard where they can view all candidates, schedule interviews, review test results, manage interview rooms, and track the entire hiring pipeline. The system includes calendar integration and automated notifications.'
    },
    {
      question: 'What types of tests are supported?',
      answer: 'We support multiple question types including multiple-choice questions (MCQ), coding challenges with syntax highlighting and auto-completion, audio/video responses, and essay-type questions. All tests can be customized based on your requirements.'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes, we offer a 14-day free trial with access to all features. No credit card required to start. You can upgrade to a paid plan at any time based on your hiring needs.'
    }
  ];

  const companyLogos = [
    { name: 'TechCorp', width: 120 },
    { name: 'GlobalSoft', width: 140 },
    { name: 'InnovateLabs', width: 130 },
    { name: 'DataSystems', width: 120 },
    { name: 'CloudTech', width: 110 },
    { name: 'NextGen', width: 125 }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="bg-gradient-to-br from-primary to-purple-600 p-2 rounded-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl text-gray-900">HireAI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className={`text-sm transition-colors ${
                  activeSection === 'home' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className={`text-sm transition-colors ${
                  activeSection === 'features' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className={`text-sm transition-colors ${
                  activeSection === 'how-it-works' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('blog')}
                className={`text-sm transition-colors ${
                  activeSection === 'blog' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                Blog
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className={`text-sm transition-colors ${
                  activeSection === 'faq' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-sm text-gray-600 hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" onClick={onLogin}>
                Login
              </Button>
              <Button onClick={onGetStarted} className="bg-primary hover:bg-primary/90">
                Sign Up
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top">
              <div className="flex flex-col space-y-4">
                <button onClick={() => scrollToSection('home')} className="text-left px-4 py-2 hover:bg-gray-50 rounded-lg">
                  Home
                </button>
                <button onClick={() => scrollToSection('features')} className="text-left px-4 py-2 hover:bg-gray-50 rounded-lg">
                  Features
                </button>
                <button onClick={() => scrollToSection('how-it-works')} className="text-left px-4 py-2 hover:bg-gray-50 rounded-lg">
                  How It Works
                </button>
                <button onClick={() => scrollToSection('blog')} className="text-left px-4 py-2 hover:bg-gray-50 rounded-lg">
                  Blog
                </button>
                <button onClick={() => scrollToSection('faq')} className="text-left px-4 py-2 hover:bg-gray-50 rounded-lg">
                  FAQ
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-left px-4 py-2 hover:bg-gray-50 rounded-lg">
                  Contact
                </button>
                <Separator />
                <Button variant="outline" onClick={onLogin} className="mx-4">
                  Login
                </Button>
                <Button onClick={onGetStarted} className="mx-4 bg-primary hover:bg-primary/90">
                  Sign Up
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
              <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered Hiring Platform
              </Badge>
              
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight">
                  Hire Smarter,
                  <br />
                  <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                    Interview Faster
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  AI-powered hiring platform with proctoring, analytics, and real-time collaboration. 
                  Transform your recruitment process today.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={onGetStarted}
                  className="bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-xl"
                >
                  Get Started
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 rounded-xl border-2"
                >
                  Request Demo
                  <Video className="ml-2 h-5 w-5" />
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <p className="text-2xl text-gray-900">10K+</p>
                  <p className="text-sm text-gray-600">Interviews</p>
                </div>
                <div>
                  <p className="text-2xl text-gray-900">500+</p>
                  <p className="text-sm text-gray-600">Companies</p>
                </div>
                <div>
                  <p className="text-2xl text-gray-900">95%</p>
                  <p className="text-sm text-gray-600">Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-300">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1748665194498-21a7e3d8ff19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5NTA2MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern workspace with laptop"
                  className="w-full h-auto"
                />
                {/* Floating Cards */}
                <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg animate-bounce">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">Interview Scheduled</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span className="text-sm">95% Pass Rate</span>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-purple-600/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-600/20 to-primary/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Company Logos */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600 mb-8">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
            {companyLogos.map((logo, index) => (
              <div key={index} className="flex items-center justify-center" style={{ width: logo.width }}>
                <div className="bg-gray-300 h-8 rounded" style={{ width: logo.width }}>
                  <span className="sr-only">{logo.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              Features
            </Badge>
            <h2 className="text-3xl md:text-4xl text-gray-900">
              Everything You Need to Hire Better
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to streamline your hiring process and help you find the best talent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border-2 border-gray-100 hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`h-7 w-7 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              How It Works
            </Badge>
            <h2 className="text-3xl md:text-4xl text-gray-900">
              Simple, Streamlined Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From application to hire in four easy steps with our intuitive platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <Card className="border-2 border-gray-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full">
                    <CardHeader className="text-center">
                      <div className="mx-auto bg-gradient-to-br from-primary to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute -top-4 -left-4 bg-white border-2 border-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                        <span className="text-primary text-sm">{step.number}</span>
                      </div>
                      <CardTitle className="text-xl">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-center">{step.description}</p>
                    </CardContent>
                  </Card>
                  
                  {/* Connector Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ChevronRight className="h-8 w-8 text-primary" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 md:py-32 bg-gradient-to-br from-primary to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl">
              Trusted by Thousands Worldwide
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Join the companies revolutionizing their hiring process with our platform.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-3">
                  <div className="flex justify-center mb-4">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <p className="text-4xl md:text-5xl">{stat.value}</p>
                  <p className="text-lg text-white/90">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section id="screenshots" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              Platform Overview
            </Badge>
            <h2 className="text-3xl md:text-4xl text-gray-900">
              Powerful, Intuitive Interface
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience seamless workflows with our beautifully designed dashboards and tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Candidate Dashboard */}
            <Card className="border-2 border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 bg-gradient-to-br from-blue-100 to-purple-100">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTUwNTIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Analytics Dashboard"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Candidate Dashboard</CardTitle>
                <CardDescription>
                  Track applications, schedule interviews, and manage your career journey all in one place.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Interview Room */}
            <Card className="border-2 border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 bg-gradient-to-br from-green-100 to-blue-100">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758876202789-7f1388c96e01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2aWRlbyUyMGludGVydmlldyUyMHJlbW90ZSUyMHdvcmt8ZW58MXx8fHwxNzU5NTA2MjAxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Video Interview"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Live Interview Room</CardTitle>
                <CardDescription>
                  Crystal-clear video interviews with screen sharing, code editors, and collaboration tools.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Admin Analytics - Full Width */}
            <Card className="border-2 border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-300 lg:col-span-2">
              <div className="relative h-64 bg-gradient-to-br from-purple-100 to-pink-100">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758876202983-c36dd5019142?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1OTQ5ODQ0MXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Admin Dashboard"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Admin Analytics Dashboard</CardTitle>
                <CardDescription>
                  Comprehensive insights with real-time analytics, hiring metrics, and data-driven reports to optimize your recruitment process.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl text-gray-900">
              Loved by HR Teams Everywhere
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See what our customers have to say about transforming their hiring process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <ImageWithFallback
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-gray-900">{testimonial.author}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <p className="text-sm text-primary">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog/Resources Section */}
      <section id="blog" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-16">
            <div className="space-y-4">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Blog & Resources
              </Badge>
              <h2 className="text-3xl md:text-4xl text-gray-900">
                Latest Insights & Guides
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl">
                Stay updated with the latest trends in hiring and talent acquisition.
              </p>
            </div>
            <Button variant="outline" className="hidden md:flex">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-white text-gray-900">
                    {post.category}
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Clock className="h-4 w-4 mr-1" />
                    {post.readTime}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{post.description}</p>
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              FAQ
            </Badge>
            <h2 className="text-3xl md:text-4xl text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about our platform. Can't find an answer? Contact our support team.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border-2 border-gray-200 rounded-xl px-6 hover:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg text-gray-900">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-5xl">
            Ready to Transform Your Hiring?
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Join thousands of companies already using HireAI to find and hire the best talent faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-white text-primary hover:bg-gray-100 h-14 px-8 rounded-xl"
            >
              Sign Up Free
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 h-14 px-8 rounded-xl"
            >
              Book a Demo
              <Video className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <p className="text-sm text-white/80">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-br from-primary to-purple-600 p-2 rounded-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl">HireAI</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered hiring platform transforming recruitment worldwide.
              </p>
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#blog" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Legal & Contact */}
            <div>
              <h4 className="mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start text-gray-400">
                  <Mail className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>support@hireai.com</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <Phone className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>San Francisco, CA</span>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="bg-gray-800 mb-8" />

          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <p>© 2025 HireAI. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}