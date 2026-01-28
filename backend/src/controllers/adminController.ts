import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";

export const listUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { search, limit = "50", offset = "0" } = req.query as {
      search?: string;
      limit?: string;
      offset?: string;
    };

    const take = Math.min(Number(limit), 100);
    const skip = Number(offset);
    const where = search
      ? {
          OR: [
            { email: { contains: search, mode: "insensitive" } },
            { fullName: { contains: search, mode: "insensitive" } },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take,
        skip,
      }),
      prisma.user.count({ where }),
    ]);

    return res.json({
      users: users.map((user) => ({
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        subscriptionType: user.subscriptionType,
        isActive: user.isActive,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        lastLoginAt: user.lastLoginAt,
      })),
      total,
    });
  } catch (err) {
    return next(err);
  }
};

export const adminAnalytics = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [totalUsers, premiumUsers, activeUsers, testsCompleted] =
      await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { subscriptionStatus: "active" } }),
        prisma.user.count({ where: { isActive: true } }),
        prisma.testResult.count(),
      ]);

    return res.json({
      users: {
        total: totalUsers,
        active: activeUsers,
        premium: premiumUsers,
      },
      engagement: {
        testsCompleted,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const createQuestion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      section,
      type,
      difficulty,
      content,
      correctAnswer,
      explanation,
      audioUrl,
      imageUrl,
    } = req.body as any;

    const question = await prisma.question.create({
      data: {
        testType: "celpip-general",
        section,
        questionType: type,
        difficulty,
        content,
        correctAnswer,
        explanation,
        audioUrl,
        imageUrl,
        tags: [],
      },
    });

    return res.status(201).json({ id: question.id });
  } catch (err) {
    return next(err);
  }
};
