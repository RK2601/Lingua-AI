import { useState } from "react";
import { Mistake } from "@/types/evaluation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface MistakeHighlighterProps {
  text: string;
  mistakes: Mistake[];
  showCorrections?: boolean;
}

export const MistakeHighlighter = ({ 
  text, 
  mistakes, 
  showCorrections = true 
}: MistakeHighlighterProps) => {
  const [hoveredMistake, setHoveredMistake] = useState<number | null>(null);

  if (!mistakes || mistakes.length === 0) {
    return <div className="text-sm whitespace-pre-wrap">{text}</div>;
  }

  // Sort mistakes by position in text (simple approach - find first occurrence)
  const mistakesWithIndices = mistakes.map((mistake, index) => {
    const position = text.indexOf(mistake.original);
    return { ...mistake, index, position };
  }).filter(m => m.position !== -1).sort((a, b) => a.position - b.position);

  // Build highlighted text
  let highlightedText: JSX.Element[] = [];
  let lastIndex = 0;

  mistakesWithIndices.forEach((mistake, idx) => {
    // Add text before mistake
    if (mistake.position > lastIndex) {
      highlightedText.push(
        <span key={`text-${idx}`}>
          {text.substring(lastIndex, mistake.position)}
        </span>
      );
    }

    // Add highlighted mistake
    const mistakeTypeColors = {
      grammar: "bg-red-100 text-red-800 border-red-300",
      vocabulary: "bg-orange-100 text-orange-800 border-orange-300",
      spelling: "bg-purple-100 text-purple-800 border-purple-300",
      punctuation: "bg-blue-100 text-blue-800 border-blue-300",
      structure: "bg-yellow-100 text-yellow-800 border-yellow-300",
      pronunciation: "bg-pink-100 text-pink-800 border-pink-300",
      fluency: "bg-indigo-100 text-indigo-800 border-indigo-300",
    };

    const colorClass = mistakeTypeColors[mistake.type] || "bg-gray-100 text-gray-800 border-gray-300";

    highlightedText.push(
      <TooltipProvider key={`mistake-${idx}`}>
        <Tooltip>
          <TooltipTrigger asChild>
            <span
              className={`inline-block border-b-2 border-dashed ${colorClass} px-1 rounded cursor-help relative`}
              onMouseEnter={() => setHoveredMistake(idx)}
              onMouseLeave={() => setHoveredMistake(null)}
            >
              {mistake.original}
              {showCorrections && (
                <span className="absolute -top-6 left-0 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none">
                  ✓ {mistake.correction}
                </span>
              )}
            </span>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-sm mb-1">
                    {mistake.type.charAt(0).toUpperCase() + mistake.type.slice(1)} Error
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">
                    {mistake.reason}
                  </div>
                  {showCorrections && (
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <div>
                        <div className="text-xs font-medium">Correction:</div>
                        <div className="text-sm font-semibold text-green-700">
                          {mistake.correction}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );

    lastIndex = mistake.position + mistake.original.length;
  });

  // Add remaining text
  if (lastIndex < text.length) {
    highlightedText.push(
      <span key="text-end">{text.substring(lastIndex)}</span>
    );
  }

  return (
    <div className="text-sm whitespace-pre-wrap leading-relaxed">
      {highlightedText.length > 0 ? highlightedText : text}
    </div>
  );
};
