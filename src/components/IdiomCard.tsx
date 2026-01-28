
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb } from "lucide-react";

interface IdiomCardProps {
  idiom: {
    idiom: string;
    meaning: string;
    example: string;
    usage: string;
  };
}

const IdiomCard = ({ idiom }: IdiomCardProps) => {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Lightbulb className="w-5 h-5 mr-2 text-yellow-600" />
          {idiom.idiom}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-medium text-muted-foreground mb-2">Meaning:</h4>
          <p className="text-sm">{idiom.meaning}</p>
        </div>
        
        <div className="p-3 bg-yellow-50 rounded-lg">
          <h4 className="font-medium text-yellow-800 mb-2">Example:</h4>
          <p className="text-sm text-yellow-700 italic">"{idiom.example}"</p>
        </div>
        
        <div>
          <Badge variant="outline" className="text-xs">
            Usage: {idiom.usage}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default IdiomCard;
