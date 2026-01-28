import { VocabularySuggestions } from "@/types/evaluation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Lightbulb } from "lucide-react";

interface VocabularyTabProps {
  suggestions: VocabularySuggestions;
}

export const VocabularyTab = ({ suggestions }: VocabularyTabProps) => {
  return (
    <div className="space-y-4">
      {suggestions.issues && suggestions.issues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Vocabulary Issues</CardTitle>
            <CardDescription>Specific words that need improvement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.issues.map((issue, index) => (
              <div key={index} className="border-l-4 border-orange-500 pl-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono">
                    {issue.wordUsed}
                  </Badge>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <Badge variant="default" className="font-mono bg-green-600">
                    {issue.shouldUse}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{issue.reason}</p>
                {issue.example && (
                  <div className="bg-muted p-3 rounded-md text-sm">
                    <span className="font-medium">Example: </span>
                    {issue.example}
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {suggestions.overallFeedback && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Overall Vocabulary Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{suggestions.overallFeedback}</p>
          </CardContent>
        </Card>
      )}

      {suggestions.improvementTips && suggestions.improvementTips.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Improvement Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {suggestions.improvementTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-green-600 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
