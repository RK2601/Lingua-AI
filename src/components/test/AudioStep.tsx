
import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, Volume2, Headphones } from "lucide-react";
import { TestStep } from "@/types/test";

interface AudioStepProps {
  stepData: TestStep;
  onAutoAdvance: () => void;
}

const AudioStep = ({ stepData, onAutoAdvance }: AudioStepProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Headphones className="w-5 h-5 mr-2" />
          {stepData.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center space-y-4">
          <p className="text-lg">{stepData.content}</p>
          <div className="bg-blue-50 p-8 rounded-lg">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <Button
                size="lg"
                onClick={handlePlayPause}
                className="w-32"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Play
                  </>
                )}
              </Button>
              <Button variant="outline" size="lg">
                <Volume2 className="w-5 h-5 mr-2" />
                Volume
              </Button>
            </div>
            <Progress value={audioProgress} className="h-2" />
            <audio
              ref={audioRef}
              src={stepData.audioUrl}
              onTimeUpdate={(e) => {
                const progress = (e.currentTarget.currentTime / e.currentTarget.duration) * 100;
                setAudioProgress(progress);
              }}
              onEnded={onAutoAdvance}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AudioStep;
