import { ReadabilitySuggestions } from "@/types/evaluation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, FileText } from "lucide-react";

interface ReadabilityTabProps {
  suggestions: ReadabilitySuggestions;
}

export const ReadabilityTab = ({ suggestions }: ReadabilityTabProps) => {
  return (
    <div className="space-y-4">
      {suggestions.grammarIssues && suggestions.grammarIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              Grammar Issues
            </CardTitle>
            <CardDescription>Grammar errors found in your response</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.grammarIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-red-500 pl-4 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="destructive" className="font-mono">
                    {issue.error}
                  </Badge>
                  <span className="text-sm text-muted-foreground">→</span>
                  <Badge variant="default" className="font-mono bg-green-600">
                    {issue.correction}
                  </Badge>
                </div>
                <div className="text-sm space-y-1">
                  <p className="font-medium">Rule: {issue.rule}</p>
                  <p className="text-muted-foreground">{issue.howToImprove}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {suggestions.sentenceStructureIssues && suggestions.sentenceStructureIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Sentence Structure Issues
            </CardTitle>
            <CardDescription>Ways to improve your sentence structure</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.sentenceStructureIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4 space-y-2">
                <p className="font-medium text-sm">{issue.issue}</p>
                <p className="text-sm text-muted-foreground">{issue.suggestion}</p>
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
    </div>
  );
};
