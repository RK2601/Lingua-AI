
import { EvaluationResult, EvaluationCriteria } from './types';
import { CalculationUtils } from './calculationUtils';
import { FeedbackGenerator } from './feedbackGenerator';

export class SimulationEvaluator {
  static evaluateSpeaking(transcript: string, questionType: string): EvaluationResult {
    console.log('Evaluating speaking response:', { transcript, questionType });
    
    const wordCount = transcript.split(' ').length;
    const complexity = CalculationUtils.analyzeComplexity(transcript);
    const coherence = CalculationUtils.analyzeCoherence(transcript);
    
    const criteria: EvaluationCriteria = {
      fluency: CalculationUtils.calculateFluency(wordCount, transcript),
      vocabulary: CalculationUtils.calculateVocabulary(transcript),
      grammar: CalculationUtils.calculateGrammar(transcript),
      pronunciation: Math.floor(Math.random() * 3) + 8, // 8-10 for simulation
      coherence: coherence,
      taskFulfillment: CalculationUtils.calculateTaskFulfillment(transcript, questionType)
    };

    const overallScore = Object.values(criteria).reduce((a, b) => a + b, 0) / Object.keys(criteria).length;
    const bandScore = Math.round(overallScore);

    const result = {
      overallScore: Math.round(overallScore * 10) / 10,
      bandScore: Math.min(12, Math.max(3, bandScore)),
      criteria,
      feedback: FeedbackGenerator.generateFeedback(criteria, questionType),
      strengths: FeedbackGenerator.identifyStrengths(criteria),
      improvements: FeedbackGenerator.identifyImprovements(criteria),
      specificTips: FeedbackGenerator.generateSpecificTips(criteria, questionType)
    };

    console.log('Evaluation result:', result);
    return result;
  }

  static evaluateWriting(text: string, questionType: string): EvaluationResult {
    console.log('Evaluating writing response:', { text, questionType });
    
    const wordCount = text.split(' ').length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    const criteria: EvaluationCriteria = {
      fluency: CalculationUtils.calculateContentScore(text, wordCount),
      vocabulary: CalculationUtils.calculateVocabulary(text),
      grammar: CalculationUtils.calculateGrammar(text),
      pronunciation: CalculationUtils.calculateOrganization(text, sentences),
      coherence: CalculationUtils.calculateOrganization(text, sentences),
      taskFulfillment: CalculationUtils.calculateTaskFulfillment(text, questionType)
    };

    const overallScore = Object.values(criteria).reduce((a, b) => a + b, 0) / Object.keys(criteria).length;
    const bandScore = Math.round(overallScore);

    const result = {
      overallScore: Math.round(overallScore * 10) / 10,
      bandScore: Math.min(12, Math.max(3, bandScore)),
      criteria,
      feedback: FeedbackGenerator.generateWritingFeedback(criteria, questionType),
      strengths: FeedbackGenerator.identifyStrengths(criteria),
      improvements: FeedbackGenerator.identifyImprovements(criteria),
      specificTips: FeedbackGenerator.generateWritingTips(criteria, questionType)
    };

    console.log('Writing evaluation result:', result);
    return result;
  }
}
