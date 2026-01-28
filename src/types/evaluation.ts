// Comprehensive evaluation result types based on AI Feedback System Analysis

export interface Mistake {
  original: string;
  correction: string;
  reason: string;
  type: 'grammar' | 'vocabulary' | 'spelling' | 'punctuation' | 'structure' | 'pronunciation' | 'fluency';
  location?: string;
}

export interface VocabularyIssue {
  wordUsed: string;
  shouldUse: string;
  reason: string;
  example?: string;
}

export interface VocabularySuggestions {
  issues: VocabularyIssue[];
  overallFeedback: string;
  improvementTips: string[];
}

export interface GrammarIssue {
  error: string;
  correction: string;
  rule: string;
  howToImprove: string;
}

export interface SentenceStructureIssue {
  issue: string;
  suggestion: string;
  example: string;
}

export interface ReadabilitySuggestions {
  grammarIssues: GrammarIssue[];
  sentenceStructureIssues: SentenceStructureIssue[];
}

export interface OrganizationIssue {
  issue: string;
  suggestion: string;
  example: string;
}

export interface LinkingWordIssue {
  currentUsage: string;
  suggestion: string;
  example: string;
}

export interface CoherenceSuggestions {
  organizationIssues: OrganizationIssue[];
  linkingWordIssues: LinkingWordIssue[];
}

export interface FormatIssue {
  issue: string;
  suggestion: string;
  example: string;
}

export interface FulfillmentSuggestions {
  missingPoints: string[];
  formatIssues: FormatIssue[];
}

export interface PronunciationIssue {
  word: string;
  issue: string;
  suggestion: string;
}

export interface FluencyIssue {
  issue: string;
  suggestion: string;
  example?: string;
}

export interface PaceIssue {
  issue: string;
  suggestion: string;
}

export interface ListenabilitySuggestions {
  pronunciationIssues: PronunciationIssue[];
  fluencyIssues: FluencyIssue[];
  paceIssues: PaceIssue[];
}

export interface ContentSuggestions {
  organizationIssues: OrganizationIssue[];
  developmentIssues: Array<{
    issue: string;
    suggestion: string;
  }>;
}

export interface TimeIssue {
  issue: string;
  suggestion: string;
}

export interface SpeakingFulfillmentSuggestions {
  missingPoints: string[];
  timeIssues: TimeIssue[];
}

export interface CriterionSpecificSuggestions {
  vocabulary: VocabularySuggestions;
  readability?: ReadabilitySuggestions;
  coherence?: CoherenceSuggestions;
  fulfillment?: FulfillmentSuggestions;
  listenability?: ListenabilitySuggestions;
  content?: ContentSuggestions;
}

export interface ComprehensiveEvaluationResult {
  overallScore: number;
  overallAssessment: string;
  scores: {
    coherence?: number;
    vocabulary: number;
    readability?: number;
    fulfillment?: number;
    content?: number;
    listenability?: number;
  };
  mistakes: Mistake[];
  improvedVersion?: string;
  criterionSpecificSuggestions: CriterionSpecificSuggestions;
  strengths: string[];
  weaknesses: string[];
  wordCount?: number;
  estimatedCELPIPLevel: string;
  evaluatedAt: string;
  modelUsed: string;
  transcript?: string;
}
