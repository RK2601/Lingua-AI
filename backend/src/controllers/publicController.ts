import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";

export const getPublicStats = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [users, testsCompleted] = await Promise.all([
      prisma.user.count(),
      prisma.testResult.count(),
    ]);

    return res.json({
      users,
      testsCompleted,
      avgImprovement: 0,
    });
  } catch (err) {
    return next(err);
  }
};
