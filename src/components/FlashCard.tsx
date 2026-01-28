
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RotateCcw, CheckCircle, XCircle } from "lucide-react";

interface FlashCardProps {
  word: {
    word: string;
    definition: string;
    synonyms: string[];
    antonyms: string[];
    example: string;
    difficulty: string;
  };
}

const FlashCard = ({ word }: FlashCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isKnown, setIsKnown] = useState<boolean | null>(null);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKnown = (known: boolean) => {
    setIsKnown(known);
    setTimeout(() => {
      setIsFlipped(false);
      setIsKnown(null);
    }, 1500);
  };

  return (
    <Card className={`h-64 cursor-pointer transition-all duration-300 hover:shadow-lg ${
      isKnown === true ? 'border-green-500 bg-green-50' : 
      isKnown === false ? 'border-red-500 bg-red-50' : ''
    }`}>
      <div className="relative h-full" onClick={handleFlip}>
        {!isFlipped ? (
          // Front of card
          <div className="h-full flex flex-col justify-center items-center p-6">
            <div className="flex items-center justify-between w-full mb-4">
              <Badge variant={word.difficulty === "Advanced" ? "destructive" : "default"}>
                {word.difficulty}
              </Badge>
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-blue-600 text-center mb-2">
              {word.word}
            </h3>
            <p className="text-sm text-muted-foreground text-center">
              Click to see definition
            </p>
          </div>
        ) : (
          // Back of card
          <div className="h-full p-4 overflow-y-auto">
            <CardHeader className="p-0 mb-3">
              <CardTitle className="text-lg text-blue-600">{word.word}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-3">
              <p className="text-sm font-medium">{word.definition}</p>
              
              <div className="text-xs">
                <p className="font-medium text-green-700 mb-1">Synonyms:</p>
                <p className="text-muted-foreground">{word.synonyms.join(", ")}</p>
              </div>
              
              <div className="text-xs">
                <p className="font-medium text-red-700 mb-1">Antonyms:</p>
                <p className="text-muted-foreground">{word.antonyms.join(", ")}</p>
              </div>
              
              <div className="text-xs pt-2 border-t">
                <p className="italic text-muted-foreground">"{word.example}"</p>
              </div>
            </CardContent>
          </div>
        )}
        
        {isFlipped && (
          <div className="absolute bottom-2 left-2 right-2 flex gap-2" onClick={(e) => e.stopPropagation()}>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 border-red-300 hover:bg-red-50"
              onClick={() => handleKnown(false)}
            >
              <XCircle className="w-4 h-4 mr-1" />
              Don't Know
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 border-green-300 hover:bg-green-50"
              onClick={() => handleKnown(true)}
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Know It
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default FlashCard;
