import OpenAI from "openai";
import { env } from "../lib/env";

const openai = new OpenAI({ apiKey: env.openaiApiKey });

interface GenerateCourseStructureParams {
  skill: string;
  courseTitle?: string;
  targetAudience?: string;
  courseLength?: number;
  weeksDuration?: number;
  hoursPerWeek?: number;
}

export const generateCourseStructure = async (
  params: GenerateCourseStructureParams
) => {
  const {
    skill,
    courseTitle,
    targetAudience = "intermediate",
    courseLength,
    weeksDuration = 4,
    hoursPerWeek = 3,
  } = params;

  const systemPrompt = `You are an expert CELPIP/IELTS course designer. Create a comprehensive course structure for teaching ${skill} skills.

Requirements:
- Target Audience: ${targetAudience}
- Duration: ${weeksDuration} weeks, ${hoursPerWeek} hours per week
- Total Hours: ${weeksDuration * hoursPerWeek} hours
${courseTitle ? `- Course Title: ${courseTitle}` : ""}

Create a structured course with:
- 4-8 modules (one per week or logical skill progression)
- Each module should have 3-5 lessons
- Each lesson should have clear learning objectives
- Include practical exercises and assessments
- Follow CELPIP/IELTS test format and requirements

Return a JSON structure with modules and lessons.`;

  const userPrompt = `Generate a complete course structure for ${skill} skills.

Course Details:
- Skill Focus: ${skill}
${courseTitle ? `- Title: ${courseTitle}` : ""}
- Target Audience: ${targetAudience}
- Duration: ${weeksDuration} weeks
- Study Time: ${hoursPerWeek} hours per week

Provide:
1. Course overview and learning objectives
2. ${weeksDuration} modules with clear progression
3. 3-5 lessons per module
4. Estimated time for each lesson
5. Learning outcomes for each module

Format as JSON with this structure:
{
  "courseTitle": "string",
  "description": "string",
  "learningObjectives": ["string"],
  "modules": [
    {
      "title": "string",
      "description": "string",
      "orderNumber": number,
      "estimatedHours": number,
      "lessons": [
        {
          "title": "string",
          "content": "string (brief description)",
          "orderNumber": number,
          "estimatedMinutes": number,
          "lessonType": "video" | "text" | "exercise" | "quiz"
        }
      ]
    }
  ]
}`;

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

  // Return the structure (modules array or full response)
  return response.modules ? response : { modules: [] };
};
