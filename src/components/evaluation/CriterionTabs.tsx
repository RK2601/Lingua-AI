import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CriterionSpecificSuggestions } from "@/types/evaluation";
import { VocabularyTab } from "./VocabularyTab";
import { ReadabilityTab } from "./ReadabilityTab";
import { CoherenceTab } from "./CoherenceTab";
import { FulfillmentTab } from "./FulfillmentTab";
import { ListenabilityTab } from "./ListenabilityTab";
import { ContentTab } from "./ContentTab";
import { BookOpen, FileText, Link2, CheckCircle, Mic, MessageSquare } from "lucide-react";

interface CriterionTabsProps {
  suggestions: CriterionSpecificSuggestions;
  scores: {
    coherence?: number;
    vocabulary: number;
    readability?: number;
    fulfillment?: number;
    content?: number;
    listenability?: number;
  };
  isSpeaking?: boolean;
}

export const CriterionTabs = ({ suggestions, scores, isSpeaking = false }: CriterionTabsProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 10) return "text-green-600";
    if (score >= 7) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 10) return "bg-green-100 text-green-700";
    if (score >= 7) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  if (isSpeaking) {
    return (
      <Tabs defaultValue="vocabulary" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {suggestions.vocabulary && (
            <TabsTrigger value="vocabulary" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Vocabulary
              <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.vocabulary)}`}>
                {scores.vocabulary}/12
              </span>
            </TabsTrigger>
          )}
          {suggestions.listenability && (
            <TabsTrigger value="listenability" className="flex items-center gap-2">
              <Mic className="w-4 h-4" />
              Listenability
              <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.listenability || 0)}`}>
                {scores.listenability || 0}/12
              </span>
            </TabsTrigger>
          )}
          {suggestions.content && (
            <TabsTrigger value="content" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Content
              <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.content || 0)}`}>
                {scores.content || 0}/12
              </span>
            </TabsTrigger>
          )}
          {suggestions.fulfillment && (
            <TabsTrigger value="fulfillment" className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Task Fulfillment
              <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.fulfillment || 0)}`}>
                {scores.fulfillment || 0}/12
              </span>
            </TabsTrigger>
          )}
        </TabsList>

        {suggestions.vocabulary && (
          <TabsContent value="vocabulary">
            <VocabularyTab suggestions={suggestions.vocabulary} />
          </TabsContent>
        )}

        {suggestions.listenability && (
          <TabsContent value="listenability">
            <ListenabilityTab suggestions={suggestions.listenability} />
          </TabsContent>
        )}

        {suggestions.content && (
          <TabsContent value="content">
            <ContentTab suggestions={suggestions.content} />
          </TabsContent>
        )}

        {suggestions.fulfillment && (
          <TabsContent value="fulfillment">
            <FulfillmentTab suggestions={suggestions.fulfillment} />
          </TabsContent>
        )}
      </Tabs>
    );
  }

  return (
    <Tabs defaultValue="vocabulary" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        {suggestions.vocabulary && (
          <TabsTrigger value="vocabulary" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Vocabulary
            <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.vocabulary)}`}>
              {scores.vocabulary}/12
            </span>
          </TabsTrigger>
        )}
        {suggestions.readability && (
          <TabsTrigger value="readability" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Readability
            <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.readability || 0)}`}>
              {scores.readability || 0}/12
            </span>
          </TabsTrigger>
        )}
        {suggestions.coherence && (
          <TabsTrigger value="coherence" className="flex items-center gap-2">
            <Link2 className="w-4 h-4" />
            Coherence
            <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.coherence || 0)}`}>
              {scores.coherence || 0}/12
            </span>
          </TabsTrigger>
        )}
        {suggestions.fulfillment && (
          <TabsTrigger value="fulfillment" className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Task Fulfillment
            <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBadge(scores.fulfillment || 0)}`}>
              {scores.fulfillment || 0}/12
            </span>
          </TabsTrigger>
        )}
      </TabsList>

      {suggestions.vocabulary && (
        <TabsContent value="vocabulary">
          <VocabularyTab suggestions={suggestions.vocabulary} />
        </TabsContent>
      )}

      {suggestions.readability && (
        <TabsContent value="readability">
          <ReadabilityTab suggestions={suggestions.readability} />
        </TabsContent>
      )}

      {suggestions.coherence && (
        <TabsContent value="coherence">
          <CoherenceTab suggestions={suggestions.coherence} />
        </TabsContent>
      )}

      {suggestions.fulfillment && (
        <TabsContent value="fulfillment">
          <FulfillmentTab suggestions={suggestions.fulfillment} />
        </TabsContent>
      )}
    </Tabs>
  );
};
