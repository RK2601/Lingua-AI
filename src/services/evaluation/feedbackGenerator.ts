
import { EvaluationCriteria } from './types';

export class FeedbackGenerator {
  static generateFeedback(criteria: EvaluationCriteria, questionType: string): string {
    const avgScore = Object.values(criteria).reduce((a, b) => a + b, 0) / Object.keys(criteria).length;
    
    if (avgScore >= 10) {
      return "Excellent performance! Your response demonstrates superior command of English with natural fluency and sophisticated vocabulary usage.";
    } else if (avgScore >= 8) {
      return "Very good performance with clear, effective communication. Minor improvements in vocabulary range or grammatical complexity could enhance your score.";
    } else if (avgScore >= 6) {
      return "Good performance with generally clear communication. Focus on expanding vocabulary, improving fluency, and ensuring complete task fulfillment.";
    } else {
      return "Your response shows developing ability. Work on fluency, vocabulary range, grammatical accuracy, and ensuring you fully address the task requirements.";
    }
  }

  static generateWritingFeedback(criteria: EvaluationCriteria, questionType: string): string {
    const avgScore = Object.values(criteria).reduce((a, b) => a + b, 0) / Object.keys(criteria).length;
    
    if (avgScore >= 10) {
      return "Excellent writing performance! Your response demonstrates superior command of English with clear organization and sophisticated language use.";
    } else if (avgScore >= 8) {
      return "Very good writing with clear ideas and effective organization. Minor improvements in vocabulary range or grammatical complexity could enhance your score.";
    } else if (avgScore >= 6) {
      return "Good writing performance with generally clear communication. Focus on better organization, expanding vocabulary, and ensuring complete task fulfillment.";
    } else {
      return "Your writing shows developing ability. Work on organization, vocabulary range, grammatical accuracy, and ensuring you fully address the task requirements.";
    }
  }

  static identifyStrengths(criteria: EvaluationCriteria): string[] {
    const strengths: string[] = [];
    
    if (criteria.fluency >= 9) strengths.push("Excellent fluency and natural rhythm");
    if (criteria.vocabulary >= 9) strengths.push("Rich and varied vocabulary usage");
    if (criteria.grammar >= 9) strengths.push("Strong grammatical accuracy and complexity");
    if (criteria.pronunciation >= 9) strengths.push("Clear and natural pronunciation");
    if (criteria.coherence >= 9) strengths.push("Well-organized and coherent ideas");
    if (criteria.taskFulfillment >= 9) strengths.push("Complete and effective task fulfillment");
    
    return strengths.length > 0 ? strengths : ["Shows good effort and developing skills"];
  }

  static identifyImprovements(criteria: EvaluationCriteria): string[] {
    const improvements: string[] = [];
    
    if (criteria.fluency < 7) improvements.push("Improve speaking fluency and reduce hesitations");
    if (criteria.vocabulary < 7) improvements.push("Expand vocabulary range and use more precise words");
    if (criteria.grammar < 7) improvements.push("Focus on grammatical accuracy and complex structures");
    if (criteria.pronunciation < 7) improvements.push("Work on pronunciation clarity and natural intonation");
    if (criteria.coherence < 7) improvements.push("Improve logical organization and idea development");
    if (criteria.taskFulfillment < 7) improvements.push("Ensure complete response to all task requirements");
    
    return improvements;
  }

  static generateSpecificTips(criteria: EvaluationCriteria, questionType: string): string[] {
    const tips: string[] = [];
    
    if (questionType.includes('advice')) {
      tips.push("Use modal verbs like 'should', 'could', 'might' when giving advice");
      tips.push("Provide specific examples and reasons to support your suggestions");
    }
    
    if (questionType.includes('experience')) {
      tips.push("Use past tense consistently when describing experiences");
      tips.push("Include details about emotions, challenges, and lessons learned");
    }
    
    if (questionType.includes('describing')) {
      tips.push("Use present continuous tense for ongoing actions in the image");
      tips.push("Describe location, people, actions, and atmosphere systematically");
    }
    
    if (criteria.vocabulary < 8) {
      tips.push("Learn synonyms for common words you use frequently");
      tips.push("Practice using idiomatic expressions appropriately");
    }
    
    return tips;
  }

  static generateWritingTips(criteria: EvaluationCriteria, questionType: string): string[] {
    const tips: string[] = [];
    
    if (questionType.includes('email')) {
      tips.push("Use appropriate email format: greeting → purpose → body → closing");
      tips.push("Match the tone to the relationship (formal/informal)");
    }
    
    if (questionType.includes('essay')) {
      tips.push("Structure: introduction → body paragraphs → conclusion");
      tips.push("Use topic sentences to start each paragraph");
    }
    
    if (criteria.vocabulary < 8) {
      tips.push("Use more varied vocabulary and avoid repetition");
      tips.push("Include some advanced vocabulary appropriate to the topic");
    }
    
    if (criteria.coherence < 8) {
      tips.push("Use linking words to connect ideas smoothly");
      tips.push("Organize paragraphs logically with clear progression");
    }
    
    return tips;
  }
}
