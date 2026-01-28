import { ContentSuggestions } from "@/types/evaluation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Lightbulb } from "lucide-react";

interface ContentTabProps {
  suggestions: ContentSuggestions;
}

export const ContentTab = ({ suggestions }: ContentTabProps) => {
  return (
    <div className="space-y-4">
      {suggestions.organizationIssues && suggestions.organizationIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Organization Issues
            </CardTitle>
            <CardDescription>Ways to improve content structure</CardDescription>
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

      {suggestions.developmentIssues && suggestions.developmentIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Development Issues
            </CardTitle>
            <CardDescription>Ways to develop your ideas more fully</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {suggestions.developmentIssues.map((issue, index) => (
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
