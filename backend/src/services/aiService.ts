import OpenAI from "openai";
import { toFile } from "openai/uploads";
import { env } from "../lib/env";

const requireOpenAiKey = () => {
  if (!env.openaiApiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }
};

const openai = new OpenAI({ apiKey: env.openaiApiKey });

export const evaluateWriting = async (
  text: string,
  questionType: string,
  prompt: string
) => {
  requireOpenAiKey();

  const systemPrompt = `You are a certified CELPIP Writing examiner with extensive experience evaluating CELPIP Writing Task responses. Your evaluation must be thorough, evidence-based, and aligned with official CELPIP scoring rubrics.

OFFICIAL CELPIP SCORING RUBRICS (0-12 scale):

1. COHERENCE & COHESION (0-12):
   - Paragraph structure: Clear topic sentences, logical organization, appropriate paragraph breaks
   - Linking words: Appropriate use of connectors (however, therefore, furthermore, etc.)
   - Logical flow: Ideas progress naturally, no abrupt transitions
   - Cohesion: Sentences connect smoothly, pronouns used correctly
   
2. VOCABULARY (0-12):
   - Word choice: Appropriate register (formal/informal based on context)
   - Variety: Avoids repetition, uses synonyms effectively
   - Precision: Words convey exact meaning, no vague terms
   - Collocations: Uses correct word combinations (e.g., "make a decision" not "do a decision")
   - Sophistication: Uses advanced vocabulary when appropriate
   
3. READABILITY (0-12):
   - Grammar: Correct verb tenses, subject-verb agreement, articles, prepositions
   - Spelling: All words spelled correctly
   - Punctuation: Proper use of commas, periods, apostrophes
   - Sentence structure: Varied sentence lengths, complex sentences used appropriately
   - Clarity: Sentences are clear and easy to understand
   
4. TASK FULFILLMENT (0-12):
   - Completeness: All required points addressed
   - Word count: Meets specified word count (typically 150-200 words)
   - Format: Appropriate format (email, letter, survey response)
   - Tone: Appropriate tone for context (formal/informal)
   - Purpose: Clearly fulfills the task's purpose

CRITICAL EVALUATION RULES:
- Evaluate ONLY what is written (do not assume or infer)
- Score each criterion independently
- Provide evidence for every score (quote specific examples)
- Identify EVERY mistake (grammar, vocabulary, spelling, punctuation)
- Suggest improvements even for correct sentences
- Be specific: Instead of "improve vocabulary," say "replace 'bad' with 'inadequate'"
- Provide corrected version of the entire response

RESPONSE FORMAT (JSON):
{
  "overallScore": number (0-12),
  "overallAssessment": "string (2-3 sentences)",
  "scores": {
    "coherence": number (0-12),
    "vocabulary": number (0-12),
    "readability": number (0-12),
    "fulfillment": number (0-12)
  },
  "mistakes": [
    {
      "original": "string (exact text with mistake)",
      "correction": "string (corrected version)",
      "reason": "string (explanation of error)",
      "type": "grammar" | "vocabulary" | "spelling" | "punctuation" | "structure",
      "location": "string (e.g., 'paragraph 1, sentence 2')"
    }
  ],
  "improvedVersion": "string (complete corrected version of the response)",
  "criterionSpecificSuggestions": {
    "vocabulary": {
      "issues": [
        {
          "wordUsed": "string",
          "shouldUse": "string",
          "reason": "string",
          "example": "string"
        }
      ],
      "overallFeedback": "string",
      "improvementTips": ["string"]
    },
    "readability": {
      "grammarIssues": [
        {
          "error": "string",
          "correction": "string",
          "rule": "string",
          "howToImprove": "string"
        }
      ],
      "sentenceStructureIssues": [
        {
          "issue": "string",
          "suggestion": "string",
          "example": "string"
        }
      ]
    },
    "coherence": {
      "organizationIssues": [
        {
          "issue": "string",
          "suggestion": "string",
          "example": "string"
        }
      ],
      "linkingWordIssues": [
        {
          "currentUsage": "string",
          "suggestion": "string",
          "example": "string"
        }
      ]
    },
    "fulfillment": {
      "missingPoints": ["string"],
      "formatIssues": [
        {
          "issue": "string",
          "suggestion": "string",
          "example": "string"
        }
      ]
    }
  },
  "strengths": ["string"],
  "weaknesses": ["string"],
  "wordCount": number,
  "estimatedCELPIPLevel": "string (M, 3-12)",
  "evaluatedAt": "string (ISO timestamp)",
  "modelUsed": "gpt-4o"
}`;

  const userPrompt = `Task Prompt: ${prompt}

Question Type: ${questionType}

User's Response:
${text}

Evaluate this response according to the CELPIP Writing rubrics. Be thorough and specific. Identify all mistakes, provide detailed feedback for each criterion, and generate a complete improved version.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    temperature: 0.3,
    max_tokens: 4000,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const result = JSON.parse(completion.choices[0].message.content ?? "{}");
  
  // Add metadata
  result.evaluatedAt = new Date().toISOString();
  result.modelUsed = "gpt-4o";
  result.wordCount = text.split(/\s+/).length;
  
  return result;
};

export const transcribeAudio = async (audioUrl: string) => {
  requireOpenAiKey();
  const response = await fetch(audioUrl);
  if (!response.ok) {
    throw new Error("Failed to download audio");
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  const file = await toFile(buffer, "audio.mp3");

  const transcription = await openai.audio.transcriptions.create({
    file,
    model: "whisper-1",
    language: "en",
  });

  return transcription.text;
};

export const evaluateSpeaking = async (
  transcript: string,
  questionType: string,
  prompt: string
) => {
  requireOpenAiKey();

  const systemPrompt = `You are a certified CELPIP Speaking examiner with extensive experience evaluating CELPIP Speaking responses. Your evaluation must be thorough, evidence-based, and aligned with official CELPIP scoring rubrics.

OFFICIAL CELPIP SPEAKING SCORING RUBRICS (0-12 scale):

1. CONTENT & COHERENCE (0-12):
   - Relevance: Response addresses the task completely
   - Organization: Ideas are logically organized and easy to follow
   - Development: Ideas are well-developed with sufficient detail
   - Coherence: Speech flows naturally, clear connections between ideas
   
2. VOCABULARY (0-12):
   - Range: Uses varied vocabulary appropriate for the task
   - Accuracy: Words used correctly, appropriate register
   - Precision: Words convey exact meaning
   - Sophistication: Uses advanced vocabulary when appropriate
   
3. LISTENABILITY (0-12):
   - Pronunciation: Clear pronunciation, minimal accent interference
   - Intonation: Natural intonation patterns, appropriate stress
   - Pace: Appropriate speaking rate (not too fast/slow)
   - Fluency: Smooth delivery, minimal hesitations, natural pauses
   - Filler words: Minimal use of "um," "uh," "like"
   
4. TASK FULFILLMENT (0-12):
   - Completeness: All required points addressed
   - Time management: Appropriate length for the task
   - Format: Follows the task format (advice, description, etc.)
   - Purpose: Clearly fulfills the task's purpose

ADDITIONAL ANALYSIS:
- Grammar: Identify grammar errors from transcript
- Fluency markers: Count filler words, long pauses, false starts
- Pronunciation indicators: Common mispronunciations inferred from transcript
- Speaking rate: Estimate words per minute (if transcript includes timing)

CRITICAL EVALUATION RULES:
- Evaluate based on the transcript (what was actually said)
- Score each criterion independently
- Provide evidence for every score
- Identify grammar errors from transcript
- Note fluency issues (filler words, pauses)
- Suggest specific improvements
- Be encouraging but honest

RESPONSE FORMAT (JSON):
{
  "overallScore": number (0-12),
  "overallAssessment": "string (2-3 sentences)",
  "scores": {
    "content": number (0-12),
    "vocabulary": number (0-12),
    "listenability": number (0-12),
    "fulfillment": number (0-12)
  },
  "mistakes": [
    {
      "original": "string (text with error)",
      "correction": "string",
      "reason": "string",
      "type": "grammar" | "vocabulary" | "pronunciation" | "fluency",
      "location": "string"
    }
  ],
  "criterionSpecificSuggestions": {
    "vocabulary": {
      "issues": [
        {
          "wordUsed": "string",
          "shouldUse": "string",
          "reason": "string",
          "example": "string"
        }
      ],
      "overallFeedback": "string",
      "improvementTips": ["string"]
    },
    "listenability": {
      "pronunciationIssues": [
        {
          "word": "string",
          "issue": "string",
          "suggestion": "string"
        }
      ],
      "fluencyIssues": [
        {
          "issue": "string (e.g., 'too many filler words')",
          "suggestion": "string",
          "example": "string"
        }
      ],
      "paceIssues": [
        {
          "issue": "string",
          "suggestion": "string"
        }
      ]
    },
    "content": {
      "organizationIssues": [
        {
          "issue": "string",
          "suggestion": "string",
          "example": "string"
        }
      ],
      "developmentIssues": [
        {
          "issue": "string",
          "suggestion": "string"
        }
      ]
    },
    "fulfillment": {
      "missingPoints": ["string"],
      "timeIssues": [
        {
          "issue": "string",
          "suggestion": "string"
        }
      ]
    }
  },
  "strengths": ["string"],
  "weaknesses": ["string"],
  "estimatedCELPIPLevel": "string (M, 3-12)",
  "evaluatedAt": "string (ISO timestamp)",
  "modelUsed": "gpt-4o",
  "transcript": "string (cleaned version if needed)"
}`;

  const userPrompt = `Task Prompt: ${prompt}

Question Type: ${questionType}

Transcription of User's Response:
${transcript}

Evaluate this speaking response according to the CELPIP Speaking rubrics. Analyze the transcript for grammar, vocabulary, and content. Note any fluency or pronunciation issues that can be inferred. Be thorough and specific.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    temperature: 0.3,
    max_tokens: 4000,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const result = JSON.parse(completion.choices[0].message.content ?? "{}");
  
  // Add metadata
  result.evaluatedAt = new Date().toISOString();
  result.modelUsed = "gpt-4o";
  result.transcript = transcript;
  
  return result;
};
