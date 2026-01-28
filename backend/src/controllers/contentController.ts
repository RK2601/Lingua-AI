import { Request, Response, NextFunction } from "express";
import { parse } from "csv-parse/sync";
import prisma from "../lib/prisma";
import { HttpError } from "../middleware/errorHandler";
import { generateQuestions } from "../services/questionGeneratorService";

interface QuestionRow {
  component: string;
  type: string;
  difficulty: string;
  question_text?: string;
  prompt?: string;
  passage?: string;
  option_a?: string;
  option_b?: string;
  option_c?: string;
  option_d?: string;
  correct_answer: string;
  explanation?: string;
  audio_url?: string;
  image_url?: string;
  tags?: string;
  test_type?: string;
}

export const bulkImportQuestions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const file = (req as any).file;
    if (!file) {
      throw new HttpError(400, "No file uploaded");
    }

    const csvContent = file.buffer.toString("utf-8");
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }) as QuestionRow[];

    const results = {
      total: records.length,
      success: 0,
      errors: [] as Array<{ row: number; error: string }>,
      created: [] as string[],
    };

    for (let i = 0; i < records.length; i++) {
      const row = records[i];
      try {
        // Validate required fields
        if (!row.component || !row.type || !row.difficulty || !row.correct_answer) {
          results.errors.push({
            row: i + 2, // +2 because CSV has header and 0-indexed
            error: "Missing required fields: component, type, difficulty, or correct_answer",
          });
          continue;
        }

        // Build content object based on question type
        const content: any = {};
        if (row.question_text) content.prompt = row.question_text;
        if (row.prompt) content.prompt = row.prompt;
        if (row.passage) content.passage = row.passage;
        if (row.option_a || row.option_b || row.option_c || row.option_d) {
          content.options = [
            row.option_a,
            row.option_b,
            row.option_c,
            row.option_d,
          ].filter(Boolean);
        }

        // Build correct answer
        const correctAnswer: any = {};
        if (row.correct_answer.match(/^[A-D]$/i)) {
          const optionIndex = row.correct_answer.toUpperCase().charCodeAt(0) - 65;
          correctAnswer.answer = content.options?.[optionIndex] || row.correct_answer;
        } else {
          correctAnswer.answer = row.correct_answer;
        }

        // Parse tags
        const tags = row.tags
          ? row.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : [];

        const question = await prisma.question.create({
          data: {
            testType: row.test_type || "celpip-general",
            section: row.component,
            questionType: row.type,
            difficulty: row.difficulty,
            content,
            correctAnswer,
            explanation: row.explanation || null,
            audioUrl: row.audio_url || null,
            imageUrl: row.image_url || null,
            tags,
            isActive: true,
          },
        });

        results.success++;
        results.created.push(question.id);
      } catch (error: any) {
        results.errors.push({
          row: i + 2,
          error: error.message || "Unknown error",
        });
      }
    }

    return res.json({
      message: `Imported ${results.success} of ${results.total} questions`,
      results,
    });
  } catch (err) {
    return next(err);
  }
};

export const downloadImportTemplate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { type } = req.query as { type?: string };

    let csvContent = "";
    if (type === "listening" || type === "reading") {
      csvContent = `component,type,difficulty,question_text,option_a,option_b,option_c,option_d,correct_answer,explanation,audio_url,tags,test_type
listening,problem-solving,medium,"What is the main problem?","Meeting canceled","Need to reschedule","Wrong location","Attendee late",B,"The caller explicitly mentions needing to change the time.",/audio/ls_001.mp3,"workplace,scheduling",celpip-general
reading,comprehension,easy,"What is the article mainly about?","Climate change","Renewable energy","Solar panels","Wind power",A,"The title and first paragraph focus on climate change.",,"environment,climate",celpip-general`;
    } else if (type === "writing") {
      csvContent = `component,type,difficulty,prompt,explanation,tags,test_type
writing,email,medium,"Write an email to your manager requesting time off for a family emergency (150-200 words)",,"email,workplace",celpip-general
writing,survey,hard,"Respond to a survey about public transportation in your city (150-200 words)",,"survey,community",celpip-general`;
    } else if (type === "speaking") {
      csvContent = `component,type,difficulty,prompt,explanation,tags,test_type
speaking,personal-experience,medium,"Describe a time you had to solve a difficult problem. What was the problem, how did you solve it, and what was the outcome?",,"problem-solving,personal",celpip-general
speaking,advice-giving,easy,"A friend is struggling with time management. Give them advice on how to improve.",,"advice,personal",celpip-general`;
    } else {
      // Default template with all fields
      csvContent = `component,type,difficulty,question_text,option_a,option_b,option_c,option_d,correct_answer,explanation,audio_url,image_url,tags,test_type
listening,problem-solving,medium,"What is the main problem?","Meeting canceled","Need to reschedule","Wrong location","Attendee late",B,"The caller explicitly mentions needing to change the time.",/audio/ls_001.mp3,,workplace,scheduling,celpip-general`;
    }

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="question-import-template-${type || "all"}.csv"`
    );
    return res.send(csvContent);
  } catch (err) {
    return next(err);
  }
};

export const generateQuestionsWithAI = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      questionType,
      count = 10,
      difficulty,
      topics,
      testType = "celpip-general",
    } = req.body as {
      questionType: "listening" | "reading" | "writing" | "speaking";
      count?: number;
      difficulty?: "easy" | "medium" | "hard";
      topics?: string[];
      testType?: string;
    };

    if (!questionType) {
      throw new HttpError(400, "questionType is required");
    }

    const generatedQuestions = await generateQuestions({
      questionType,
      count: Math.min(count, 50), // Limit to 50 at a time
      difficulty,
      topics,
      testType,
    });

    return res.json({
      message: `Generated ${generatedQuestions.length} questions`,
      questions: generatedQuestions,
    });
  } catch (err) {
    return next(err);
  }
};

export const listQuestions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      section,
      type,
      difficulty,
      testType,
      search,
      limit = "50",
      offset = "0",
    } = req.query as {
      section?: string;
      type?: string;
      difficulty?: string;
      testType?: string;
      search?: string;
      limit?: string;
      offset?: string;
    };

    const take = Math.min(Number(limit), 100);
    const skip = Number(offset);

    const where: any = {};
    if (section) where.section = section;
    if (type) where.questionType = type;
    if (difficulty) where.difficulty = difficulty;
    if (testType) where.testType = testType;
    if (search) {
      where.OR = [
        { explanation: { contains: search, mode: "insensitive" } },
        { tags: { has: search } },
      ];
    }

    const [questions, total] = await Promise.all([
      prisma.question.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take,
        skip,
        select: {
          id: true,
          section: true,
          questionType: true,
          difficulty: true,
          content: true,
          explanation: true,
          isActive: true,
          usageCount: true,
          tags: true,
          createdAt: true,
        },
      }),
      prisma.question.count({ where }),
    ]);

    return res.json({ questions, total });
  } catch (err) {
    return next(err);
  }
};
