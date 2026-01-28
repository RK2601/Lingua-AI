
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare } from "lucide-react";

interface PhraseConnectorProps {
  phrase: {
    phrase: string;
    meaning: string;
    example: string;
    category: string;
  };
}

const PhraseConnector = ({ phrase }: PhraseConnectorProps) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Addition":
        return "bg-green-100 text-green-700";
      case "Contrast":
        return "bg-orange-100 text-orange-700";
      case "Result":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
            {phrase.phrase}
          </CardTitle>
          <Badge className={getCategoryColor(phrase.category)}>
            {phrase.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-medium text-muted-foreground mb-2">Meaning:</h4>
          <p className="text-sm">{phrase.meaning}</p>
        </div>
        
        <div className="p-3 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-800 mb-2">Example:</h4>
          <p className="text-sm text-blue-700 italic">"{phrase.example}"</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PhraseConnector;
