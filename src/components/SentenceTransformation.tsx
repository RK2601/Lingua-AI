
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowDown } from "lucide-react";

interface SentenceTransformationProps {
  transformation: {
    basic: string;
    advanced: string;
    improvements: string[];
  };
}

const SentenceTransformation = ({ transformation }: SentenceTransformationProps) => {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center">
          <ArrowDown className="w-5 h-5 mr-2 text-blue-600" />
          Sentence Enhancement
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-400">
          <h4 className="font-medium text-red-800 mb-2">Basic Sentence:</h4>
          <p className="text-red-700">{transformation.basic}</p>
        </div>
        
        <div className="flex justify-center">
          <ArrowDown className="w-6 h-6 text-blue-600" />
        </div>
        
        <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
          <h4 className="font-medium text-green-800 mb-2">Advanced Sentence:</h4>
          <p className="text-green-700">{transformation.advanced}</p>
        </div>
        
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-800 mb-2">Improvements Made:</h4>
          <div className="flex flex-wrap gap-2">
            {transformation.improvements.map((improvement, index) => (
              <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-700">
                {improvement}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SentenceTransformation;
