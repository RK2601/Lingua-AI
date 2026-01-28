
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TestStep } from "@/types/test";

interface TestProgressBarProps {
  testId: string | undefined;
  currentStepData: TestStep;
  testProgress: number;
  currentStep: number;
  totalSteps: number;
}

const TestProgressBar = ({ 
  testId, 
  currentStepData, 
  testProgress, 
  currentStep, 
  totalSteps 
}: TestProgressBarProps) => {
  return (
    <div className="bg-white border-b">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="font-medium">CELPIP Full Length Test {testId}</span>
            <Badge variant="outline" className="capitalize">
              {currentStepData?.section} {currentStepData?.part && `- Part ${currentStepData.part}`}
            </Badge>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-muted-foreground">
              Progress: {Math.round(testProgress)}%
            </span>
            <div className="w-32">
              <Progress value={testProgress} className="h-1.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestProgressBar;
