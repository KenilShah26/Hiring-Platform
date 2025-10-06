import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Captions } from 'lucide-react';
import { Button } from '../../ui/button';
import { RadioGroup, RadioGroupItem } from '../../ui/radio-group';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Question } from '../ActiveTestInterface';

interface QuestionAudioVideoProps {
  question: Question;
  onAnswer: (answer: string) => void;
}

export function QuestionAudioVideo({ question, onAnswer }: QuestionAudioVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(120); // 2 minutes mock duration
  const [answer, setAnswer] = useState('');
  const mediaRef = useRef<HTMLDivElement>(null);

  // Mock audio/video controls
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleCaptionsToggle = () => {
    setShowCaptions(!showCaptions);
  };

  const handleAnswerChange = (value: string) => {
    setAnswer(value);
    onAnswer(value);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Mock captions
  const currentCaption = showCaptions ? "This is a sample caption text that would appear based on the audio content." : "";

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">{question.question}</h3>
      </div>
      
      {/* Media Player */}
      <div className="border rounded-lg overflow-hidden bg-black">
        {/* Video/Audio Display Area */}
        <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
          <div className="text-center text-white">
            {question.type === 'video' ? (
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center">
                  <Play className="h-8 w-8" />
                </div>
                <p className="text-sm opacity-75">Video Content</p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center">
                  <Volume2 className="h-8 w-8" />
                </div>
                <p className="text-sm opacity-75">Audio Content</p>
              </div>
            )}
          </div>

          {/* Captions Overlay */}
          {showCaptions && currentCaption && (
            <div className="absolute bottom-4 left-4 right-4 bg-black/80 text-white p-3 rounded text-sm">
              {currentCaption}
            </div>
          )}
        </div>

        {/* Media Controls */}
        <div className="bg-slate-900 text-white p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePlayPause}
                className="text-white hover:bg-white/20"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMuteToggle}
                className="text-white hover:bg-white/20"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>

              <span className="text-sm">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleCaptionsToggle}
              className={`text-white hover:bg-white/20 ${showCaptions ? 'bg-white/20' : ''}`}
            >
              <Captions className="h-4 w-4" />
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="mt-2">
            <div className="w-full bg-white/20 rounded-full h-1">
              <div 
                className="bg-white h-1 rounded-full transition-all duration-300"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Question Response */}
      <div className="space-y-4">
        <h4 className="font-medium">Your Response:</h4>
        
        {/* Multiple choice for audio/video questions */}
        <RadioGroup value={answer} onValueChange={handleAnswerChange} className="space-y-3">
          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="option1" id="av-option1" />
            <Label htmlFor="av-option1" className="flex-1 cursor-pointer">
              The speaker discussed project management methodologies
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="option2" id="av-option2" />
            <Label htmlFor="av-option2" className="flex-1 cursor-pointer">
              The content focused on software development practices
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="option3" id="av-option3" />
            <Label htmlFor="av-option3" className="flex-1 cursor-pointer">
              The presentation covered team collaboration strategies
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="option4" id="av-option4" />
            <Label htmlFor="av-option4" className="flex-1 cursor-pointer">
              The topic was about data analysis techniques
            </Label>
          </div>
        </RadioGroup>

        {/* Instructions */}
        <div className="text-sm text-muted-foreground space-y-1">
          <p>• Listen to/watch the entire content before answering</p>
          <p>• Captions are available and can be toggled on/off</p>
          <p>• You can replay the content as many times as needed</p>
        </div>
      </div>
    </div>
  );
}