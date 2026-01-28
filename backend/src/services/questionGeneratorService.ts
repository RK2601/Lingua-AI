import OpenAI from "openai";
import { env } from "../lib/env";
import prisma from "../lib/prisma";

const openai = new OpenAI({ apiKey: env.openaiApiKey });

interface GenerateQuestionsParams {
  questionType: "listening" | "reading" | "writing" | "speaking";
  count: number;
  difficulty?: "easy" | "medium" | "hard";
  topics?: string[];
  testType?: string;
}

export const generateQuestions = async (params: GenerateQuestionsParams) => {
  if (!openai) {
    throw new Error("OpenAI API key not configured. Please set OPENAI_API_KEY in your .env file.");
  }

  const { questionType, count, difficulty = "medium", topics = [], testType = "celpip-general" } = params;

  const systemPrompt = `You are an expert CELPIP test question creator. Generate high-quality, authentic CELPIP ${questionType} questions that match official CELPIP format and difficulty levels.

Requirements:
- Questions must be realistic and similar to actual CELPIP test questions
- Difficulty: ${difficulty}
- Topics: ${topics.length > 0 ? topics.join(", ") : "General topics appropriate for CELPIP"}
- Test Type: ${testType}

For ${questionType} questions:
${getQuestionTypeInstructions(questionType)}

Return a JSON array of questions. Each question must include all required fields.`;

  const userPrompt = `Generate ${count} CELPIP ${questionType} questions with ${difficulty} difficulty.${
    topics.length > 0 ? ` Focus on these topics: ${topics.join(", ")}.` : ""
  }

Return as JSON array with this structure:
${getQuestionJSONStructure(questionType)}`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    temperature: 0.7,
    max_tokens: 4000,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const responseContent = completion.choices[0].message.content ?? "{}";
  let response: any;
  try {
    response = JSON.parse(responseContent);
  } catch (error) {
    console.error("Failed to parse AI response:", responseContent);
    throw new Error("AI returned invalid JSON response");
  }
  
  // Handle both {questions: [...]} and direct array formats
  const questions = Array.isArray(response) ? response : (response.questions || []);

  // Save questions to database
  const createdQuestions = [];
  for (const q of questions) {
    try {
      const question = await prisma.question.create({
        data: {
          testType: testType,
          section: questionType,
          questionType: q.type || "general",
          difficulty: difficulty,
          content: q.content || {},
          correctAnswer: q.correctAnswer || {},
          explanation: q.explanation || null,
          audioUrl: q.audioUrl || null,
          imageUrl: q.imageUrl || null,
          tags: q.tags || [],
          isActive: false, // Start as draft for review
        },
      });
      createdQuestions.push(question);
    } catch (error) {
      console.error("Error creating question:", error);
    }
  }

  return createdQuestions;
};

function getQuestionTypeInstructions(type: string): string {
  switch (type) {
    case "listening":
      return `- Include realistic conversation scenarios (workplace, daily life, etc.)
- Provide 4 multiple choice options (A, B, C, D)
- Include audio description or transcript
- Focus on problem-solving, information retrieval, or daily life situations`;
    case "reading":
      return `- Include passages (emails, articles, correspondence)
- Provide 4 multiple choice options
- Focus on comprehension, information retrieval, or inference
- Passages should be 100-300 words`;
    case "writing":
      return `- Provide clear task prompts (email writing, survey response)
- Specify word count (150-200 words)
- Include task requirements
- Provide evaluation criteria`;
    case "speaking":
      return `- Provide speaking task prompts
- Include preparation time (30-60 seconds)
- Include response time (60-90 seconds)
- Focus on personal experience, advice, descriptions, opinions`;
    default:
      return "";
  }
}

function getQuestionJSONStructure(type: string): string {
  switch (type) {
    case "listening":
    case "reading":
      return `{
  "questions": [
    {
      "type": "problem-solving",
      "content": {
        "prompt": "Question text",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "passage": "For reading: passage text"
      },
      "correctAnswer": { "answer": "Option B" },
      "explanation": "Why this is correct",
      "tags": ["workplace", "scheduling"]
    }
  ]
}`;
    case "writing":
      return `{
  "questions": [
    {
      "type": "email",
      "content": {
        "prompt": "Write an email to your manager requesting time off (150-200 words)"
      },
      "correctAnswer": { "sample": "Sample response" },
      "explanation": "Task requirements",
      "tags": ["email", "workplace"]
    }
  ]
}`;
    case "speaking":
      return `{
  "questions": [
    {
      "type": "personal-experience",
      "content": {
        "prompt": "Describe a time you had to solve a difficult problem"
      },
      "correctAnswer": { "sample": "Sample response" },
      "explanation": "Task requirements",
      "tags": ["problem-solving", "personal"]
    }
  ]
}`;
    default:
      return "{}";
  }
}
