
import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video } from "lucide-react";
import { TestStep } from "@/types/test";

interface VideoStepProps {
  stepData: TestStep;
  onNext: () => void;
  onAutoAdvance: () => void;
}

const VideoStep = ({ stepData, onNext, onAutoAdvance }: VideoStepProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Video className="w-5 h-5 mr-2" />
          {stepData.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
          <video
            ref={videoRef}
            className="w-full h-full rounded-lg"
            autoPlay={stepData.isAutoPlay}
            controls
            onEnded={onAutoAdvance}
          >
            <source src={stepData.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="text-center text-muted-foreground">{stepData.content}</p>
        <div className="flex justify-center">
          <Button onClick={onNext}>Next</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoStep;
