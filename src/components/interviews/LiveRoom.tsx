import { useState, useEffect } from 'react';
import { 
  Mic, MicOff, Camera, CameraOff, Monitor, MessageSquare, 
  Phone, Settings, Clock, Users, StickyNote, Send, X, Code 
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { InterviewData } from '../InterviewsLayout';
import { CodeEditor } from './CodeEditor';

interface LiveRoomProps {
  interviewData: InterviewData;
  onEnd: () => void;
  onNoShow: () => void;
}

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: Date;
}

export function LiveRoom({ interviewData, onEnd, onNoShow }: LiveRoomProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showCodeEditor, setShowCodeEditor] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [notes, setNotes] = useState('');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRecording, setIsRecording] = useState(true);
  const [networkStatus, setNetworkStatus] = useState<'stable' | 'unstable' | 'poor'>('stable');

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'Sarah Johnson',
      message: 'Welcome! We\'ll start with a brief introduction and then move to technical questions.',
      timestamp: new Date(Date.now() - 60000)
    }
  ]);

  // Simulate elapsed time
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate network status changes
  useEffect(() => {
    const networkTimer = setInterval(() => {
      const statuses: Array<'stable' | 'unstable' | 'poor'> = ['stable', 'stable', 'stable', 'unstable', 'stable'];
      setNetworkStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 10000);

    return () => clearInterval(networkTimer);
  }, []);

  const formatElapsedTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        sender: 'You',
        message: chatMessage.trim(),
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, newMessage]);
      setChatMessage('');
    }
  };

  const handleLeave = () => {
    if (window.confirm('Are you sure you want to leave the interview?')) {
      onEnd();
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        setIsMuted(prev => !prev);
      } else if (e.key === 'c' || e.key === 'C') {
        setIsCameraOff(prev => !prev);
      } else if (e.key === 'Escape') {
        handleLeave();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Network Status Alert */}
      {networkStatus !== 'stable' && (
        <Alert className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-auto bg-amber-50 border-amber-200">
          <AlertDescription className="text-amber-800">
            {networkStatus === 'unstable' ? '⚠️ Network unstable' : '🔴 Poor connection'}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex h-screen">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Grid */}
          <div className="flex-1 p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
              {/* Candidate Video (Self) */}
              <div className="relative bg-gray-800 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  {isCameraOff ? (
                    <div className="text-center">
                      <CameraOff className="h-12 w-12 mx-auto mb-2 text-gray-500" />
                      <p className="text-gray-400">Camera Off</p>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-2">
                          <span className="text-2xl">You</span>
                        </div>
                        <p className="text-sm">Candidate</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge variant="secondary" className="bg-gray-700/80 text-white">
                    You
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  {isMuted && <Badge variant="destructive" className="text-xs"><MicOff className="h-3 w-3" /></Badge>}
                  {isRecording && <Badge variant="destructive" className="text-xs">REC</Badge>}
                </div>
              </div>

              {/* Interviewer Videos */}
              {interviewData.interviewers.map((interviewer, index) => (
                <div key={index} className="relative bg-gray-800 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-full bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center">
                      <div className="text-center">
                        <Avatar className="w-20 h-20 mx-auto mb-2">
                          <AvatarFallback className="text-xl bg-white/20">
                            {interviewer.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <p className="text-sm">{interviewer.name}</p>
                        <p className="text-xs text-gray-300">{interviewer.role}</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="secondary" className="bg-gray-700/80 text-white text-xs">
                      {interviewer.name.split(' ')[0]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            <div className="flex items-center justify-between">
              {/* Left Controls */}
              <div className="flex items-center space-x-2">
                <Button
                  variant={isMuted ? "destructive" : "secondary"}
                  size="sm"
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-3"
                >
                  {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </Button>
                
                <Button
                  variant={isCameraOff ? "destructive" : "secondary"}
                  size="sm"
                  onClick={() => setIsCameraOff(!isCameraOff)}
                  className="p-3"
                >
                  {isCameraOff ? <CameraOff className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
                </Button>
                
                <Button
                  variant={isScreenSharing ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setIsScreenSharing(!isScreenSharing)}
                  className="p-3"
                >
                  <Monitor className="h-5 w-5" />
                </Button>
              </div>

              {/* Center Status */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">{formatElapsedTime(elapsedTime)}</span>
                </div>
                
                {isRecording && (
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm">Recording</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">{interviewData.interviewers.length + 1}</span>
                </div>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-2">
                <Button
                  variant={showCodeEditor ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setShowCodeEditor(!showCodeEditor)}
                  className="p-3"
                  title="Open Code Editor"
                >
                  <Code className="h-5 w-5" />
                </Button>
                
                <Button
                  variant={showChat ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setShowChat(!showChat)}
                  className="p-3"
                  title="Toggle Chat"
                >
                  <MessageSquare className="h-5 w-5" />
                </Button>
                
                <Button
                  variant={showNotes ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setShowNotes(!showNotes)}
                  className="p-3"
                  title="Toggle Notes"
                >
                  <StickyNote className="h-5 w-5" />
                </Button>
                
                <Button
                  variant="secondary"
                  size="sm"
                  className="p-3"
                  title="Settings"
                >
                  <Settings className="h-5 w-5" />
                </Button>
                
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleLeave}
                  className="p-3"
                  title="Leave Interview"
                >
                  <Phone className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        {(showChat || showNotes) && (
          <div className="w-80 bg-white text-gray-900 border-l">
            {/* Sidebar Header */}
            <div className="p-4 border-b bg-gray-50">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">
                  {showChat && showNotes ? 'Chat & Notes' : showChat ? 'Chat' : 'Notes'}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowChat(false);
                    setShowNotes(false);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              {showChat && showNotes && (
                <div className="flex mt-2 bg-gray-200 rounded p-1">
                  <button className="flex-1 py-1 px-2 text-sm rounded bg-white shadow-sm">Chat</button>
                  <button className="flex-1 py-1 px-2 text-sm rounded">Notes</button>
                </div>
              )}
            </div>

            {/* Chat Panel */}
            {showChat && (
              <div className="flex-1 flex flex-col h-96">
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {chatMessages.map((message) => (
                      <div key={message.id} className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{message.sender}</span>
                          <span className="text-xs text-gray-500">
                            {message.timestamp.toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{message.message}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                
                <div className="p-4 border-t">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Type a message..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="sm">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {showNotes && !showChat && (
              <div className="flex-1 p-4">
                <Textarea
                  placeholder="Take personal notes here (visible only to you)..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-80 resize-none"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 p-4 flex justify-center space-x-4 lg:hidden">
        <Button
          variant={isMuted ? "destructive" : "secondary"}
          size="sm"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </Button>
        
        <Button
          variant={isCameraOff ? "destructive" : "secondary"}
          size="sm"
          onClick={() => setIsCameraOff(!isCameraOff)}
        >
          {isCameraOff ? <CameraOff className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
        </Button>
        
        <Button
          variant="destructive"
          size="sm"
          onClick={handleLeave}
        >
          <Phone className="h-5 w-5" />
        </Button>
      </div>

      {/* Code Editor Overlay */}
      <CodeEditor 
        isVisible={showCodeEditor}
        onClose={() => setShowCodeEditor(false)}
      />
    </div>
  );
}