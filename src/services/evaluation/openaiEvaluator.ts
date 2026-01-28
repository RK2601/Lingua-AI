
import { EvaluationResult, EvaluationCriteria } from './types';
import { SimulationEvaluator } from './simulationEvaluator';

export class OpenAIEvaluator {
  static async evaluateSpeaking(transcript: string, questionType: string, apiKey: string): Promise<EvaluationResult> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4.1-2025-04-14',
          messages: [
            {
              role: 'system',
              content: `You are a CELPIP Speaking Test evaluator. Evaluate the following speaking response on a 12-point scale (M, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12) based on:
              - Fluency and Coherence
              - Vocabulary Range and Accuracy
              - Grammatical Range and Accuracy
              - Pronunciation and Intonation
              - Task Fulfillment
              
              Question Type: ${questionType}
              
              Provide scores for each criterion (1-12) and overall feedback. Return as JSON with this structure:
              {
                "fluency": number,
                "vocabulary": number,
                "grammar": number,
                "pronunciation": number,
                "coherence": number,
                "taskFulfillment": number,
                "overallScore": number,
                "feedback": "string",
                "strengths": ["string"],
                "improvements": ["string"],
                "specificTips": ["string"]
              }`
            },
            {
              role: 'user',
              content: `Please evaluate this speaking response: "${transcript}"`
            }
          ],
          temperature: 0.3,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const evaluation = JSON.parse(data.choices[0].message.content);
      
      return {
        overallScore: evaluation.overallScore,
        bandScore: evaluation.overallScore, // CELPIP uses same scale
        criteria: {
          fluency: evaluation.fluency,
          vocabulary: evaluation.vocabulary,
          grammar: evaluation.grammar,
          pronunciation: evaluation.pronunciation,
          coherence: evaluation.coherence,
          taskFulfillment: evaluation.taskFulfillment
        },
        feedback: evaluation.feedback,
        strengths: evaluation.strengths,
        improvements: evaluation.improvements,
        specificTips: evaluation.specificTips
      };
    } catch (error) {
      console.error('OpenAI evaluation error:', error);
      return SimulationEvaluator.evaluateSpeaking(transcript, questionType);
    }
  }

  static async evaluateWriting(text: string, questionType: string, apiKey: string): Promise<EvaluationResult> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4.1-2025-04-14',
          messages: [
            {
              role: 'system',
              content: `You are a CELPIP Writing Test evaluator. Evaluate the following writing response on a 12-point scale (M, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12) based on:
              - Content and Ideas
              - Vocabulary Range and Accuracy
              - Grammatical Range and Accuracy
              - Organization and Coherence
              - Task Fulfillment
              
              Question Type: ${questionType}
              
              Provide scores for each criterion (1-12) and overall feedback. Return as JSON with this structure:
              {
                "content": number,
                "vocabulary": number,
                "grammar": number,
                "organization": number,
                "taskFulfillment": number,
                "overallScore": number,
                "feedback": "string",
                "strengths": ["string"],
                "improvements": ["string"],
                "specificTips": ["string"]
              }`
            },
            {
              role: 'user',
              content: `Please evaluate this writing response: "${text}"`
            }
          ],
          temperature: 0.3,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const evaluation = JSON.parse(data.choices[0].message.content);

      return {
        overallScore: evaluation.overallScore,
        bandScore: evaluation.overallScore,
        criteria: {
          fluency: evaluation.content,
          vocabulary: evaluation.vocabulary,
          grammar: evaluation.grammar,
          pronunciation: evaluation.organization,
          coherence: evaluation.organization,
          taskFulfillment: evaluation.taskFulfillment
        },
        feedback: evaluation.feedback,
        strengths: evaluation.strengths,
        improvements: evaluation.improvements,
        specificTips: evaluation.specificTips
      };
    } catch (error) {
      console.error('OpenAI evaluation error:', error);
      return SimulationEvaluator.evaluateWriting(text, questionType);
    }
  }
}
