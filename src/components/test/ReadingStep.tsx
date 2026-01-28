
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock } from "lucide-react";
import { TestStep } from "@/types/test";
import { formatTime } from "@/hooks/useTestTimer";

interface ReadingStepProps {
  stepData: TestStep;
  timeRemaining: number;
  onNext: () => void;
}

const ReadingStep = ({ stepData, timeRemaining, onNext }: ReadingStepProps) => {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Reading Passage</CardTitle>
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
        <CardContent>
          <div className="prose max-w-none max-h-96 overflow-y-auto">
            <p>Sample reading passage would be displayed here. This would contain the actual text that students need to read and comprehend to answer the questions on the right side.</p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 max-h-96 overflow-y-auto">
          {stepData.questions?.map((question, index) => (
            <div key={question.id} className="space-y-2">
              <h4 className="font-medium">Question {index + 1}</h4>
              <p className="text-sm text-muted-foreground">{question.text}</p>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select answer" />
                </SelectTrigger>
                <SelectContent>
                  {question.options?.map((option: string, optIndex: number) => (
                    <SelectItem key={optIndex} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
          <Button onClick={onNext} className="w-full mt-6">
            Submit Answers
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReadingStep;
