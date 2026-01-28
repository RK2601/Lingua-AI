import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Copy, Check } from "lucide-react";
import { toast } from "sonner";

interface ImprovedVersionProps {
  original: string;
  improved: string;
  mistakes?: Array<{
    original: string;
    correction: string;
    type: string;
  }>;
}

export const ImprovedVersion = ({ original, improved, mistakes }: ImprovedVersionProps) => {
  const [showComparison, setShowComparison] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(improved);
      setCopied(true);
      toast.success("Improved version copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy text");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Improved Version</CardTitle>
            <CardDescription>
              See the corrected version of your response
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowComparison(!showComparison)}
            >
              {showComparison ? (
                <>
                  <EyeOff className="w-4 h-4 mr-2" />
                  Hide Comparison
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Show Comparison
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {showComparison ? (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm font-medium mb-2 text-red-600">Your Original Response</div>
              <div className="bg-red-50 border border-red-200 rounded-md p-4 text-sm whitespace-pre-wrap leading-relaxed">
                {original}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium mb-2 text-green-600">Improved Version</div>
              <div className="bg-green-50 border border-green-200 rounded-md p-4 text-sm whitespace-pre-wrap leading-relaxed">
                {improved}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="text-sm font-medium mb-2 text-green-600">Improved Version</div>
            <div className="bg-green-50 border border-green-200 rounded-md p-4 text-sm whitespace-pre-wrap leading-relaxed">
              {improved}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
