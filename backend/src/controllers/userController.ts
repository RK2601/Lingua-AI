import { Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";

const toNumber = (value: unknown) =>
  typeof value === "number" ? value : value ? Number(value) : null;

export const getMe = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });

    if (!user) {
      throw new HttpError(404, "User not found");
    }

    return res.json({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      avatar: user.avatarUrl,
      profile: user.profile
        ? {
            testType: user.profile.testType,
            targetScore: user.profile.targetScore,
            testDate: user.profile.testDate,
            studyHoursPerWeek: user.profile.studyHoursPerWeek,
            currentLevel: user.profile.currentLevel,
            totalStudyHours: user.profile.totalStudyHours,
            studyStreakDays: user.profile.studyStreakDays,
          }
        : null,
      subscription: {
        type: user.subscriptionType,
        status: user.subscriptionStatus,
        expiresAt: user.subscriptionExpiresAt,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const updateMe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { fullName, avatar, profile } = req.body as {
      fullName?: string;
      avatar?: string;
      profile?: {
        testType?: string;
        targetScore?: number;
        testDate?: string;
        studyHoursPerWeek?: number;
        currentLevel?: string;
      };
    };

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        fullName,
        avatarUrl: avatar,
        profile: profile
          ? {
              upsert: {
                create: {
                  testType: profile.testType,
                  targetScore: profile.targetScore,
                  testDate: profile.testDate ? new Date(profile.testDate) : undefined,
                  studyHoursPerWeek: profile.studyHoursPerWeek,
                  currentLevel: profile.currentLevel,
                },
                update: {
                  testType: profile.testType,
                  targetScore: profile.targetScore,
                  testDate: profile.testDate ? new Date(profile.testDate) : undefined,
                  studyHoursPerWeek: profile.studyHoursPerWeek,
                  currentLevel: profile.currentLevel,
                },
              },
            }
          : undefined,
      },
      include: { profile: true },
    });

    return res.json({
      message: "Profile updated successfully",
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatarUrl,
        profile: user.profile,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const getStats = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const [profile, results, aggregate] = await Promise.all([
      prisma.userProfile.findUnique({ where: { userId } }),
      prisma.testResult.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 20,
        include: { testAttempt: true },
      }),
      prisma.testResult.aggregate({
        where: { userId },
        _avg: {
          overallScore: true,
          listeningScore: true,
          readingScore: true,
          writingScore: true,
          speakingScore: true,
        },
        _count: { _all: true },
      }),
    ]);

    const improvement =
      results.length >= 2
        ? toNumber(results[0].overallScore) - toNumber(results[1].overallScore)
        : 0;

    return res.json({
      overall: {
        testsCompleted: aggregate._count._all,
        avgScore: toNumber(aggregate._avg.overallScore) ?? 0,
        improvement,
        studyHours: profile?.totalStudyHours ?? 0,
        streak: profile?.studyStreakDays ?? 0,
      },
      bySection: {
        listening: {
          avgScore: toNumber(aggregate._avg.listeningScore) ?? 0,
          testsCompleted: aggregate._count._all,
        },
        reading: {
          avgScore: toNumber(aggregate._avg.readingScore) ?? 0,
          testsCompleted: aggregate._count._all,
        },
        writing: {
          avgScore: toNumber(aggregate._avg.writingScore) ?? 0,
          testsCompleted: aggregate._count._all,
        },
        speaking: {
          avgScore: toNumber(aggregate._avg.speakingScore) ?? 0,
          testsCompleted: aggregate._count._all,
        },
      },
      recentTests: results.slice(0, 5).map((result) => ({
        id: result.id,
        testType: result.testAttempt?.testType ?? "unknown",
        overallScore: toNumber(result.overallScore),
        completedAt: result.createdAt,
      })),
      weakAreas: resultWeakAreas(results),
      strengths: resultStrengths(results),
    });
  } catch (err) {
    return next(err);
  }
};

export const getProgress = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { from, to, section } = req.query as {
      from?: string;
      to?: string;
      section?: string;
    };

    const where: any = { userId };
    if (from || to) {
      where.createdAt = {};
      if (from) where.createdAt.gte = new Date(from);
      if (to) where.createdAt.lte = new Date(to);
    }

    const results = await prisma.testResult.findMany({
      where,
      orderBy: { createdAt: "asc" },
    });

    const scoreHistory = results.map((result) => ({
      date: result.createdAt,
      listening: toNumber(result.listeningScore),
      reading: toNumber(result.readingScore),
      writing: toNumber(result.writingScore),
      speaking: toNumber(result.speakingScore),
      overall: toNumber(result.overallScore),
    }));

    const improvements = section
      ? []
      : [
          {
            section: "listening",
            change:
              results.length >= 2
                ? toNumber(results.at(-1)?.listeningScore) -
                  toNumber(results.at(-2)?.listeningScore)
                : 0,
          },
          {
            section: "reading",
            change:
              results.length >= 2
                ? toNumber(results.at(-1)?.readingScore) -
                  toNumber(results.at(-2)?.readingScore)
                : 0,
          },
          {
            section: "writing",
            change:
              results.length >= 2
                ? toNumber(results.at(-1)?.writingScore) -
                  toNumber(results.at(-2)?.writingScore)
                : 0,
          },
          {
            section: "speaking",
            change:
              results.length >= 2
                ? toNumber(results.at(-1)?.speakingScore) -
                  toNumber(results.at(-2)?.speakingScore)
                : 0,
          },
        ];

    return res.json({
      scoreHistory,
      improvements,
    });
  } catch (err) {
    return next(err);
  }
};

const resultWeakAreas = (results: any[]) => {
  if (!results.length) return [];
  const latest = results[0];
  const areas = [
    { section: "listening", value: toNumber(latest.listeningScore) },
    { section: "reading", value: toNumber(latest.readingScore) },
    { section: "writing", value: toNumber(latest.writingScore) },
    { section: "speaking", value: toNumber(latest.speakingScore) },
  ];

  return areas
    .filter((area) => typeof area.value === "number")
    .sort((a, b) => (a.value ?? 0) - (b.value ?? 0))
    .slice(0, 2)
    .map((area) => area.section);
};

const resultStrengths = (results: any[]) => {
  if (!results.length) return [];
  const latest = results[0];
  const areas = [
    { section: "listening", value: toNumber(latest.listeningScore) },
    { section: "reading", value: toNumber(latest.readingScore) },
    { section: "writing", value: toNumber(latest.writingScore) },
    { section: "speaking", value: toNumber(latest.speakingScore) },
  ];

  return areas
    .filter((area) => typeof area.value === "number")
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
    .slice(0, 2)
    .map((area) => area.section);
};
