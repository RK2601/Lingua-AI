import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";

export const getQuestions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { section, type, difficulty, limit } = req.query as {
      section?: string;
      type?: string;
      difficulty?: string;
      limit?: string;
    };

    const where: any = {};
    if (section) where.section = section;
    if (type) where.questionType = type;
    if (difficulty) where.difficulty = difficulty;

    const take = limit ? Math.min(Number(limit), 50) : 10;
    const [questions, total] = await Promise.all([
      prisma.question.findMany({ where, take }),
      prisma.question.count({ where }),
    ]);

    return res.json({ questions, total, limit: take });
  } catch (err) {
    return next(err);
  }
};

export const getQuestionById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const question = await prisma.question.findUnique({
      where: { id: req.params.id },
    });
    if (!question) {
      throw new HttpError(404, "Question not found");
    }

    return res.json(question);
  } catch (err) {
    return next(err);
  }
};

export const submitPractice = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { questionId, userAnswer, timeSpent } = req.body as {
      questionId: string;
      userAnswer: any;
      timeSpent: number;
    };

    const question = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!question) {
      throw new HttpError(404, "Question not found");
    }

    const attempt = await prisma.testAttempt.create({
      data: { userId, testType: "practice", component: question.section },
    });

    await prisma.testResponse.create({
      data: {
        testAttemptId: attempt.id,
        questionId,
        userAnswer,
        timeSpent,
      },
    });

    return res.json({
      explanation: question.explanation ?? "",
      isCorrect: null,
      correctAnswer: question.correctAnswer ?? null,
    });
  } catch (err) {
    return next(err);
  }
};
