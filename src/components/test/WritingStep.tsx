
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Clock, PenTool } from "lucide-react";
import { TestStep } from "@/types/test";
import { formatTime } from "@/hooks/useTestTimer";

interface WritingStepProps {
  stepData: TestStep;
  timeRemaining: number;
  selectedTask: string;
  writingResponse: string;
  setWritingResponse: (value: string) => void;
  onTaskSelection: (task: string) => void;
  onNext: () => void;
}

const WritingStep = ({ 
  stepData, 
  timeRemaining, 
  selectedTask, 
  writingResponse, 
  setWritingResponse, 
  onTaskSelection, 
  onNext 
}: WritingStepProps) => {
  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <PenTool className="w-5 h-5 mr-2" />
            {stepData.title}
          </CardTitle>
          {timeRemaining > 0 && (
            <div className="flex items-center space-x-2 text-orange-600">
              <Clock className="w-4 h-4" />
              <span className="font-mono text-xl md:text-lg font-semibold">
                {formatTime(timeRemaining)}
              </span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-lg leading-relaxed">{stepData.content}</p>
          </div>
          
          {stepData.questions?.[0]?.options && !selectedTask && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Choose a topic:</h3>
              <div className="grid gap-3">
                {stepData.questions[0].options.map((option: string, index: number) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="p-4 h-auto text-left justify-start"
                    onClick={() => onTaskSelection(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
              {timeRemaining < 30 && (
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ⚠️ If you don't select a topic, one will be assigned automatically.
                  </p>
                </div>
              )}
            </div>
          )}
          
          {(selectedTask || !stepData.questions?.[0]?.options) && (
            <div className="space-y-4">
              {selectedTask && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">Selected topic: <strong>{selectedTask}</strong></p>
                </div>
              )}
              
              <div className="border rounded-lg">
                <div className="p-3 bg-gray-50 border-b flex items-center justify-between">
                  <span className="text-sm font-medium">Your Response</span>
                  <span className="text-sm text-muted-foreground">
                    {writingResponse.split(' ').filter(w => w.length > 0).length} words
                    {stepData.questions?.[0]?.wordLimit && ` / ${stepData.questions[0].wordLimit}`}
                  </span>
                </div>
                <Textarea
                  placeholder="Start typing your response here..."
                  className="min-h-[400px] border-0 resize-none focus:ring-0"
                  value={writingResponse}
                  onChange={(e) => setWritingResponse(e.target.value)}
                />
              </div>
              
              <div className="flex justify-end">
                <Button onClick={onNext} disabled={writingResponse.trim().length < 50}>
                  Submit Response
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default WritingStep;
