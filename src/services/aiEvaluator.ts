
import { EvaluationResult } from './evaluation/types';
import { SimulationEvaluator } from './evaluation/simulationEvaluator';
import { apiFetch } from '@/lib/api';

export type { EvaluationCriteria, EvaluationResult } from './evaluation/types';

export class AIEvaluator {
  static async evaluateSpeaking(
    transcript: string,
    questionType: string,
    prompt?: string
  ): Promise<EvaluationResult> {
    try {
      const result = await apiFetch<{
        transcript: string;
        evaluation: any;
      }>("/ai/evaluate-speaking", {
        method: "POST",
        body: JSON.stringify({
          transcript,
          taskPrompt: prompt ?? questionType,
          taskType: questionType,
        }),
      });

      return mapEvaluation(result.evaluation, "speaking");
    } catch {
      return SimulationEvaluator.evaluateSpeaking(transcript, questionType);
    }
  }

  static async evaluateWriting(
    text: string,
    questionType: string,
    prompt?: string
  ): Promise<EvaluationResult> {
    try {
      const result = await apiFetch<{ evaluation: any }>("/ai/evaluate-writing", {
        method: "POST",
        body: JSON.stringify({
          text,
          taskPrompt: prompt ?? questionType,
          taskType: questionType,
        }),
      });

      return mapEvaluation(result.evaluation, "writing");
    } catch {
      return SimulationEvaluator.evaluateWriting(text, questionType);
    }
  }
}

const toNumber = (value: unknown, fallback = 0) =>
  typeof value === "number" && !Number.isNaN(value) ? value : fallback;

const mapEvaluation = (
  evaluation: any,
  type: "writing" | "speaking"
): EvaluationResult => {
  const scores = evaluation?.scores ?? {};
  const content = toNumber(scores.content ?? scores.coherence ?? scores.contentCoherence);
  const vocabulary = toNumber(scores.vocabulary);
  const readability = toNumber(scores.readability ?? scores.listenability);
  const taskFulfillment = toNumber(scores.taskFulfillment);
  const overall =
    toNumber(scores.overall) ||
    (content + vocabulary + readability + taskFulfillment) / 4 ||
    0;

  return {
    overallScore: overall,
    bandScore: Math.round(overall),
    criteria: {
      fluency: type === "speaking" ? readability : 0,
      vocabulary,
      grammar: toNumber(scores.grammar),
      pronunciation: type === "speaking" ? readability : 0,
      coherence: content,
      taskFulfillment,
    },
    feedback:
      evaluation?.feedback?.content ||
      evaluation?.feedback?.fluency ||
      evaluation?.feedback?.readability ||
      "Evaluation completed.",
    strengths: evaluation?.strengths ?? evaluation?.feedback?.strengths ?? [],
    improvements: evaluation?.improvements ?? evaluation?.feedback?.weaknesses ?? [],
    specificTips: evaluation?.recommendations ?? evaluation?.feedback?.recommendations ?? [],
  };
};
