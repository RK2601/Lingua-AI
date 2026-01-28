
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { TestStep } from "@/types/test";

interface PopupStepProps {
  stepData: TestStep;
  onNext: () => void;
}

const PopupStep = ({ stepData, onNext }: PopupStepProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="max-w-2xl mx-4">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <CardTitle className="text-2xl">{stepData.title}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-lg text-muted-foreground">{stepData.content}</p>
          <Button size="lg" onClick={onNext} className="w-full">
            Start Test
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PopupStep;
