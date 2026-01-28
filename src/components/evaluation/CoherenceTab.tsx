import { CoherenceSuggestions } from "@/types/evaluation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link2, FileText } from "lucide-react";

interface CoherenceTabProps {
  suggestions: CoherenceSuggestions;
}

export const CoherenceTab = ({ suggestions }: CoherenceTabProps) => {
  return (
    <div className="space-y-4">
      {suggestions.organizationIssues && suggestions.organizationIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Organization Issues
            </CardTitle>
            <CardDescription>Ways to improve paragraph structure and organization</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.organizationIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-purple-500 pl-4 space-y-2">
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

      {suggestions.linkingWordIssues && suggestions.linkingWordIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Link2 className="w-5 h-5" />
              Linking Word Issues
            </CardTitle>
            <CardDescription>Improve connections between ideas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.linkingWordIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-indigo-500 pl-4 space-y-2">
                <div className="text-sm">
                  <span className="font-medium">Current: </span>
                  <span className="text-muted-foreground">{issue.currentUsage}</span>
                </div>
                <div className="text-sm">
                  <span className="font-medium">Suggestion: </span>
                  <span className="text-green-700 font-semibold">{issue.suggestion}</span>
                </div>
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
