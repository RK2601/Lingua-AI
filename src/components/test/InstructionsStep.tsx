
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SkipForward, Headphones, BookOpen, PenTool, Mic, FileText } from "lucide-react";
import { TestStep } from "@/types/test";

interface InstructionsStepProps {
  stepData: TestStep;
  onNext: () => void;
}

const InstructionsStep = ({ stepData, onNext }: InstructionsStepProps) => {
  const getSectionIcon = (section: string) => {
    switch (section) {
      case 'listening': return <Headphones className="w-5 h-5" />;
      case 'reading': return <BookOpen className="w-5 h-5" />;
      case 'writing': return <PenTool className="w-5 h-5" />;
      case 'speaking': return <Mic className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {getSectionIcon(stepData.section)}
            <div>
              <CardTitle className="capitalize">{stepData.section} Test</CardTitle>
              {stepData.part && (
                <CardDescription>Part {stepData.part}</CardDescription>
              )}
            </div>
          </div>
          <Badge variant="outline">Instructions</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">{stepData.title}</h2>
          <div className="prose max-w-none">
            <p className="text-lg leading-relaxed">{stepData.content}</p>
          </div>
          {stepData.imageUrl && (
            <div className="flex justify-center my-8">
              <img 
                src={stepData.imageUrl} 
                alt="Instruction context" 
                className="max-w-full h-auto rounded-lg shadow-lg border border-gray-200"
                onError={(e) => {
                  console.log('Image failed to load:', stepData.imageUrl);
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}
          <div className="flex justify-center pt-4">
            <Button size="lg" onClick={onNext}>
              <SkipForward className="w-5 h-5 mr-2" />
              Continue
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InstructionsStep;
