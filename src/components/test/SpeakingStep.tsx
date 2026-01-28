
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff } from "lucide-react";
import { TestStep } from "@/types/test";
import { formatTime } from "@/hooks/useTestTimer";

interface SpeakingStepProps {
  stepData: TestStep;
  timeRemaining: number;
  prepTimeRemaining: number;
  showPrepTimer: boolean;
  isRecording: boolean;
  selectedOption: string;
  setSelectedOption: (value: string) => void;
  onStartPreparation: () => void;
  onRecordToggle: () => void;
}

const SpeakingStep = ({ 
  stepData, 
  timeRemaining, 
  prepTimeRemaining, 
  showPrepTimer, 
  isRecording, 
  selectedOption, 
  setSelectedOption, 
  onStartPreparation, 
  onRecordToggle 
}: SpeakingStepProps) => {
  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Mic className="w-5 h-5 mr-2" />
            {stepData.title}
          </CardTitle>
          <div className="flex items-center space-x-4">
            <Badge variant="outline">
              Prep: {stepData.prepTime}s
            </Badge>
            <Badge variant="outline">
              Recording: {stepData.timerDuration}s
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-lg leading-relaxed">{stepData.content}</p>
              </div>
              
              {stepData.options && (
                <div className="space-y-3">
                  <h4 className="font-medium">Choose ONE:</h4>
                  {stepData.options.map((option: string, index: number) => (
                    <Button
                      key={index}
                      variant={selectedOption === option ? "default" : "outline"}
                      className="w-full text-left justify-start p-4 h-auto"
                      onClick={() => setSelectedOption(option)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              {stepData.imageUrl && (
                <div className="flex justify-center">
                  <img 
                    src={stepData.imageUrl} 
                    alt="Speaking task visual"
                    className="max-w-full h-64 object-contain rounded-lg shadow-lg"
                  />
                </div>
              )}
              
              {stepData.imageOptions && (
                <div className="grid grid-cols-1 gap-4">
                  {stepData.imageOptions.map((imageUrl: string, index: number) => (
                    <div key={index} className="text-center">
                      <img 
                        src={imageUrl} 
                        alt={stepData.options?.[index]}
                        className="w-full h-32 object-cover rounded-lg mb-2"
                      />
                      <p className="text-sm font-medium">{stepData.options?.[index]}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {showPrepTimer ? (
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <h3 className="text-lg font-medium mb-2">Preparation Time</h3>
              <div className="text-4xl font-mono font-bold text-yellow-600 mb-2">
                {formatTime(prepTimeRemaining)}
              </div>
              <p className="text-sm text-yellow-800">Use this time to organize your thoughts</p>
            </div>
          ) : timeRemaining > 0 ? (
            <div className="text-center space-y-4">
              <div className="p-6 bg-red-50 rounded-lg">
                <h3 className="text-lg font-medium mb-2">Recording Time</h3>
                <div className="text-4xl font-mono font-bold text-red-600 mb-4">
                  {formatTime(timeRemaining)}
                </div>
                <Button
                  size="lg"
                  variant={isRecording ? "destructive" : "default"}
                  onClick={onRecordToggle}
                  className="w-40"
                >
                  {isRecording ? (
                    <>
                      <MicOff className="w-5 h-5 mr-2" />
                      Stop Recording
                    </>
                  ) : (
                    <>
                      <Mic className="w-5 h-5 mr-2" />
                      Start Recording
                    </>
                  )}
                </Button>
                {isRecording && (
                  <div className="flex items-center justify-center space-x-2 text-red-600 mt-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">Recording in progress...</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <Button size="lg" onClick={onStartPreparation}>
                Start Preparation Time
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SpeakingStep;
