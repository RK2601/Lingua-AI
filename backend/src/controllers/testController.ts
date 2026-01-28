import { Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";

export const startTest = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { testType, mockExamId, section } = req.body as {
      testType: "mock_exam" | "practice" | "component";
      mockExamId?: string;
      section?: string;
    };

    const attempt = await prisma.testAttempt.create({
      data: {
        userId,
        testType,
        mockExamId: mockExamId ?? undefined,
        component: section ?? undefined,
      },
    });

    const questions = await loadQuestions(testType, mockExamId, section);
    return res.status(201).json({
      attemptId: attempt.id,
      questions,
      timeAllocation: {
        listening: 3000,
        reading: 3600,
        writing: 3600,
        speaking: 1200,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const saveProgress = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { attemptId, currentSection, currentQuestion } = req.body as {
      attemptId: string;
      currentSection: string;
      currentQuestion: number;
    };

    await prisma.testAttempt.update({
      where: { id: attemptId },
      data: { currentSection, currentQuestion },
    });

    return res.json({ saved: true });
  } catch (err) {
    return next(err);
  }
};

export const submitTest = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { attemptId, answers } = req.body as {
      attemptId: string;
      answers: Record<string, any>;
    };

    const attempt = await prisma.testAttempt.findUnique({
      where: { id: attemptId },
    });
    if (!attempt || attempt.userId !== userId) {
      throw new HttpError(404, "Test attempt not found");
    }

    const result = await prisma.$transaction(async (tx) => {
      for (const [questionId, answer] of Object.entries(answers)) {
        await tx.testResponse.create({
          data: {
            testAttemptId: attemptId,
            questionId,
            userAnswer: answer,
          },
        });
      }

      await tx.testAttempt.update({
        where: { id: attemptId },
        data: { status: "completed", completedAt: new Date() },
      });

      return tx.testResult.create({
        data: {
          testAttemptId: attemptId,
          userId,
        },
      });
    });

    return res.json({ resultId: result.id, processing: true });
  } catch (err) {
    return next(err);
  }
};

export const getResult = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const resultId = req.params.resultId;
    const result = await prisma.testResult.findUnique({
      where: { id: resultId },
      include: {
        testAttempt: {
          include: {
            mockExam: true,
            testResponses: {
              include: { question: true },
            },
          },
        },
      },
    });
    if (!result || result.userId !== userId) {
      throw new HttpError(404, "Result not found");
    }

    const attempt = result.testAttempt;
    const questions =
      attempt?.testResponses.map((response) => ({
        id: response.questionId,
        section: response.question.section,
        question: formatQuestionContent(response.question.content),
        userAnswer: formatAnswer(response.userAnswer),
        correctAnswer: formatAnswer(response.question.correctAnswer),
        isCorrect: response.isCorrect ?? false,
        explanation: response.question.explanation ?? "",
        aiTips: extractAiTips(result.aiFeedback, response.questionId),
      })) ?? [];

    return res.json({
      id: result.id,
      attemptId: result.testAttemptId,
      scores: {
        overall: result.overallScore,
        listening: result.listeningScore,
        reading: result.readingScore,
        writing: result.writingScore,
        speaking: result.speakingScore,
      },
      detailedScores: result.detailedScores,
      feedback: {
        testName:
          attempt?.mockExam?.title ??
          (attempt?.testType === "component"
            ? `${attempt?.component ?? "component"} practice`
            : "Test Review"),
        testType: attempt?.testType === "mock_exam" ? "full" : attempt?.component ?? "full",
        duration: attempt?.timeTaken ? `${Math.round(attempt.timeTaken / 60)} min` : "N/A",
        sectionScores: [
          { section: "listening", score: result.listeningScore ?? 0, maxScore: 12 },
          { section: "reading", score: result.readingScore ?? 0, maxScore: 12 },
          { section: "writing", score: result.writingScore ?? 0, maxScore: 12 },
          { section: "speaking", score: result.speakingScore ?? 0, maxScore: 12 },
        ],
        questions,
      },
      completedAt: result.createdAt,
    });
  } catch (err) {
    return next(err);
  }
};

export const saveResultFeedback = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const resultId = req.params.resultId;
    const { aiFeedback, detailedScores, scores } = req.body as {
      aiFeedback?: Record<string, unknown>;
      detailedScores?: Record<string, unknown>;
      scores?: {
        overall?: number;
        listening?: number;
        reading?: number;
        writing?: number;
        speaking?: number;
      };
    };

    const result = await prisma.testResult.findUnique({ where: { id: resultId } });
    if (!result || result.userId !== userId) {
      throw new HttpError(404, "Result not found");
    }

    await prisma.testResult.update({
      where: { id: resultId },
      data: {
        aiFeedback: aiFeedback ?? undefined,
        detailedScores: detailedScores ?? undefined,
        overallScore: scores?.overall ?? undefined,
        listeningScore: scores?.listening ?? undefined,
        readingScore: scores?.reading ?? undefined,
        writingScore: scores?.writing ?? undefined,
        speakingScore: scores?.speaking ?? undefined,
      },
    });

    return res.json({ saved: true });
  } catch (err) {
    return next(err);
  }
};

export const getHistory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const results = await prisma.testResult.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 50,
      include: { testAttempt: true },
    });

    return res.json({
      results: results.map((result) => ({
        id: result.id,
        testType: result.testAttempt?.testType ?? "unknown",
        overallScore: result.overallScore,
        completedAt: result.createdAt,
      })),
      total: results.length,
    });
  } catch (err) {
    return next(err);
  }
};

const loadQuestions = async (
  testType: string,
  mockExamId?: string,
  section?: string
) => {
  if (testType === "mock_exam" && mockExamId) {
    const exam = await prisma.mockExam.findUnique({
      where: { id: mockExamId },
    });
    if (!exam) return [];
    const ids = [
      ...exam.listeningQuestions,
      ...exam.readingQuestions,
      ...exam.writingQuestions,
      ...exam.speakingQuestions,
    ];
    return prisma.question.findMany({ where: { id: { in: ids } } });
  }

  if (section) {
    return prisma.question.findMany({
      where: { section, isActive: true },
      take: 10,
    });
  }

  return [];
};

const formatQuestionContent = (content: any) => {
  if (!content) return "";
  if (typeof content === "string") return content;

  const prompt = content.prompt ?? content.text ?? content.question ?? "";
  const passage = content.passage ? `\n\nPassage:\n${content.passage}` : "";
  const options = Array.isArray(content.options)
    ? `\n\nOptions:\n${content.options.map((opt: string, idx: number) => `${idx + 1}. ${opt}`).join("\n")}`
    : "";
  const questions = Array.isArray(content.questions)
    ? `\n\nQuestions:\n${content.questions
        .map((q: any, idx: number) => {
          const qText = q.text ?? q.question ?? "";
          const qOptions = Array.isArray(q.options)
            ? ` (${q.options.join(", ")})`
            : "";
          return `${idx + 1}. ${qText}${qOptions}`;
        })
        .join("\n")}`
    : "";

  return `${prompt}${passage}${options}${questions}`.trim();
};

const formatAnswer = (answer: any) => {
  if (answer == null) return "";
  if (typeof answer === "string") return answer;
  if (typeof answer === "number" || typeof answer === "boolean") return String(answer);
  if (Array.isArray(answer)) return answer.join(", ");
  if (typeof answer === "object") {
    if ("selected" in answer) return String(answer.selected);
    if ("text" in answer) return String(answer.text);
    if ("answer" in answer) return String(answer.answer);
    return JSON.stringify(answer);
  }
  return String(answer);
};

const extractAiTips = (aiFeedback: any, questionId: string): string[] => {
  if (!aiFeedback) return [];
  const tipsByQuestion = aiFeedback.questionTips || aiFeedback.tipsByQuestion;
  if (tipsByQuestion && typeof tipsByQuestion === "object") {
    const tips = tipsByQuestion[questionId];
    if (Array.isArray(tips)) return tips.map((tip) => String(tip));
    if (typeof tips === "string") return [tips];
  }
  const genericTips = aiFeedback.tips || aiFeedback.recommendations;
  if (Array.isArray(genericTips)) return genericTips.map((tip) => String(tip));
  return [];
};
