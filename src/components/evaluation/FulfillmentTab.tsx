import { FulfillmentSuggestions } from "@/types/evaluation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface FulfillmentTabProps {
  suggestions: FulfillmentSuggestions;
}

export const FulfillmentTab = ({ suggestions }: FulfillmentTabProps) => {
  return (
    <div className="space-y-4">
      {suggestions.missingPoints && suggestions.missingPoints.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-500" />
              Missing Points
            </CardTitle>
            <CardDescription>Required elements that were not addressed</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {suggestions.missingPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {suggestions.formatIssues && suggestions.formatIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-500" />
              Format Issues
            </CardTitle>
            <CardDescription>Formatting and structure improvements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.formatIssues.map((issue, index) => (
              <div key={index} className="border-l-4 border-yellow-500 pl-4 space-y-2">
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
