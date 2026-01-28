
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  RotateCcw,
  Shuffle,
  CheckCircle,
  XCircle,
  ArrowRight,
  Lightbulb,
  MessageSquare
} from "lucide-react";
import Header from "@/components/Header";
import FlashCard from "@/components/FlashCard";
import SentenceTransformation from "@/components/SentenceTransformation";
import PhraseConnector from "@/components/PhraseConnector";
import IdiomCard from "@/components/IdiomCard";

const VocabularyBuilder = () => {
  const [activeTab, setActiveTab] = useState("flashcards");

  const vocabularyWords = [
    {
      word: "Extraordinary",
      definition: "Very unusual or remarkable",
      synonyms: ["Exceptional", "Outstanding", "Remarkable"],
      antonyms: ["Ordinary", "Common", "Typical"],
      example: "The performance was extraordinary and left everyone amazed.",
      difficulty: "Advanced"
    },
    {
      word: "Magnificent",
      definition: "Impressively beautiful or elaborate",
      synonyms: ["Splendid", "Superb", "Wonderful"],
      antonyms: ["Plain", "Ordinary", "Modest"],
      example: "The magnificent cathedral took centuries to build.",
      difficulty: "Intermediate"
    },
    {
      word: "Abundant",
      definition: "Existing in large quantities; plentiful",
      synonyms: ["Plentiful", "Copious", "Ample"],
      antonyms: ["Scarce", "Limited", "Sparse"],
      example: "The region has abundant natural resources.",
      difficulty: "Intermediate"
    },
    {
      word: "Meticulous",
      definition: "Showing great attention to detail; very careful",
      synonyms: ["Careful", "Precise", "Thorough"],
      antonyms: ["Careless", "Sloppy", "Hasty"],
      example: "She was meticulous in her research methodology.",
      difficulty: "Advanced"
    }
  ];

  const sentenceTransformations = [
    {
      basic: "The weather is bad today.",
      advanced: "The weather is exceptionally terrible today, and needless to say, it's ruining everyone's mood.",
      improvements: ["Added intensifier (exceptionally)", "adjective (terrible)", "connector (needless to say)"]
    },
    {
      basic: "I don't like working on the weekend.",
      advanced: "To be honest, I strongly dislike working on the weekends, especially since it disrupts my relaxation time.",
      improvements: ["Idiom (to be honest)", "intensifier (strongly)", "connector (especially since)", "added context"]
    },
    {
      basic: "She didn't finish the report on time.",
      advanced: "Unfortunately, she didn't finish the report on time, thereby causing a delay in the project.",
      improvements: ["Connector (unfortunately, thereby)", "added consequence (causing a delay)"]
    }
  ];

  const phrasesConnectors = [
    {
      phrase: "Moreover",
      meaning: "To add emphasis",
      example: "I enjoy reading books; moreover, they help improve my vocabulary.",
      category: "Addition"
    },
    {
      phrase: "Furthermore",
      meaning: "To add supporting information",
      example: "The company offers great benefits; furthermore, they provide flexible hours.",
      category: "Addition"
    },
    {
      phrase: "Nevertheless",
      meaning: "Despite what has been said",
      example: "The task was difficult; nevertheless, we completed it on time.",
      category: "Contrast"
    },
    {
      phrase: "Consequently",
      meaning: "As a result of",
      example: "It rained heavily; consequently, the match was cancelled.",
      category: "Result"
    },
    {
      phrase: "In addition",
      meaning: "To introduce another point",
      example: "In addition to math, he excels in science.",
      category: "Addition"
    },
    {
      phrase: "On the contrary",
      meaning: "To show opposite view",
      example: "I thought it would be boring; on the contrary, it was fascinating.",
      category: "Contrast"
    }
  ];

  const idioms = [
    {
      idiom: "Break the ice",
      meaning: "To start a conversation or make people feel comfortable",
      example: "John told a joke to break the ice at the meeting.",
      usage: "Social situations, presentations"
    },
    {
      idiom: "Piece of cake",
      meaning: "Something very easy to do",
      example: "The exam was a piece of cake for Maria.",
      usage: "Describing difficulty level"
    },
    {
      idiom: "Hit the nail on the head",
      meaning: "To be exactly right about something",
      example: "You hit the nail on the head with your analysis.",
      usage: "Agreeing with accuracy"
    },
    {
      idiom: "The ball is in your court",
      meaning: "It's your turn to take action",
      example: "I've done my part; the ball is in your court now.",
      usage: "Responsibility transfer"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
            Vocabulary Builder
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enhance your English vocabulary with interactive flashcards, sentence transformation, and comprehensive word studies
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
          <TabsList className="grid grid-cols-5 w-full mb-8">
            <TabsTrigger value="flashcards">
              <BookOpen className="w-4 h-4 mr-2" />
              Flash Cards
            </TabsTrigger>
            <TabsTrigger value="transformation">
              <ArrowRight className="w-4 h-4 mr-2" />
              Sentence Transform
            </TabsTrigger>
            <TabsTrigger value="phrases">
              <MessageSquare className="w-4 h-4 mr-2" />
              Phrases & Connectors
            </TabsTrigger>
            <TabsTrigger value="idioms">
              <Lightbulb className="w-4 h-4 mr-2" />
              Idioms
            </TabsTrigger>
            <TabsTrigger value="synonyms">
              <Shuffle className="w-4 h-4 mr-2" />
              Word Relations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="flashcards">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vocabularyWords.map((word, index) => (
                <FlashCard key={index} word={word} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="transformation">
            <div className="space-y-6">
              {sentenceTransformations.map((transformation, index) => (
                <SentenceTransformation key={index} transformation={transformation} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="phrases">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {phrasesConnectors.map((phrase, index) => (
                <PhraseConnector key={index} phrase={phrase} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="idioms">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {idioms.map((idiom, index) => (
                <IdiomCard key={index} idiom={idiom} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="synonyms">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vocabularyWords.map((word, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl text-blue-600">{word.word}</CardTitle>
                      <Badge variant={word.difficulty === "Advanced" ? "destructive" : "default"}>
                        {word.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>{word.definition}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-green-700 mb-2">Synonyms:</h4>
                      <div className="flex flex-wrap gap-2">
                        {word.synonyms.map((synonym, i) => (
                          <Badge key={i} variant="secondary" className="bg-green-100 text-green-700">
                            {synonym}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-red-700 mb-2">Antonyms:</h4>
                      <div className="flex flex-wrap gap-2">
                        {word.antonyms.map((antonym, i) => (
                          <Badge key={i} variant="secondary" className="bg-red-100 text-red-700">
                            {antonym}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-sm text-muted-foreground italic">
                        "{word.example}"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Progress Section */}
        <Card className="max-w-4xl mx-auto mt-12 bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-blue-600">87</div>
                <div className="text-sm text-muted-foreground">Words Learned</div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-green-600">23</div>
                <div className="text-sm text-muted-foreground">Sentences Transformed</div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-purple-600">45</div>
                <div className="text-sm text-muted-foreground">Idioms Mastered</div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-orange-600">92%</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default VocabularyBuilder;
