import { ListenabilitySuggestions } from "@/types/evaluation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, Volume2, Gauge } from "lucide-react";

interface ListenabilityTabProps {
  suggestions: ListenabilitySuggestions;
}

export const ListenabilityTab = ({ suggestions }: ListenabilityTabProps) => {
  return (
    <div className="space-y-4">
      {suggestions.pronunciationIssues && suggestions.pronunciationIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Mic className="w-5 h-5" />
              Pronunciation Issues
            </CardTitle>
            <CardDescription>Words that may need pronunciation practice</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {suggestions.pronunciationIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-pink-500 pl-4 space-y-1">
                <div className="font-medium text-sm">{issue.word}</div>
                <p className="text-sm text-muted-foreground">{issue.issue}</p>
                <p className="text-sm">{issue.suggestion}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {suggestions.fluencyIssues && suggestions.fluencyIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Volume2 className="w-5 h-5" />
              Fluency Issues
            </CardTitle>
            <CardDescription>Ways to improve your speaking flow</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {suggestions.fluencyIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-indigo-500 pl-4 space-y-1">
                <p className="font-medium text-sm">{issue.issue}</p>
                <p className="text-sm text-muted-foreground">{issue.suggestion}</p>
                {issue.example && (
                  <div className="bg-muted p-3 rounded-md text-sm mt-2">
                    <span className="font-medium">Example: </span>
                    {issue.example}
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {suggestions.paceIssues && suggestions.paceIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Gauge className="w-5 h-5" />
              Pace Issues
            </CardTitle>
            <CardDescription>Speaking speed adjustments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {suggestions.paceIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4 space-y-1">
                <p className="font-medium text-sm">{issue.issue}</p>
                <p className="text-sm text-muted-foreground">{issue.suggestion}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
