
export interface EvaluationCriteria {
  fluency: number;
  vocabulary: number;
  grammar: number;
  pronunciation: number;
  coherence: number;
  taskFulfillment: number;
}

export interface EvaluationResult {
  overallScore: number;
  bandScore: number; // CELPIP 12-point scale
  criteria: EvaluationCriteria;
  feedback: string;
  strengths: string[];
  improvements: string[];
  specificTips: string[];
}
