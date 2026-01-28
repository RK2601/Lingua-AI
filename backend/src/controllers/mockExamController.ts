import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";

export const listMockExams = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const exams = await prisma.mockExam.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });

    return res.json({
      exams: exams.map((exam) => ({
        id: exam.id,
        title: exam.title,
        description: exam.description,
        testType: exam.testType,
        difficulty: exam.difficulty,
        duration:
          (exam.listeningTime + exam.readingTime + exam.writingTime + exam.speakingTime) /
          60,
        questionsCount: {
          listening: exam.listeningQuestions.length,
          reading: exam.readingQuestions.length,
          writing: exam.writingQuestions.length,
          speaking: exam.speakingQuestions.length,
        },
      })),
    });
  } catch (err) {
    return next(err);
  }
};

export const getMockExam = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const exam = await prisma.mockExam.findUnique({
      where: { id: req.params.id },
    });

    if (!exam) {
      return res.status(404).json({ error: "Mock exam not found" });
    }

    return res.json(exam);
  } catch (err) {
    return next(err);
  }
};

export const createMockExam = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      description,
      testType,
      listeningQuestions,
      readingQuestions,
      writingQuestions,
      speakingQuestions,
      difficulty,
    } = req.body as {
      title: string;
      description?: string;
      testType: string;
      listeningQuestions: string[];
      readingQuestions: string[];
      writingQuestions: string[];
      speakingQuestions: string[];
      difficulty?: string;
    };

    if (!title || !testType) {
      return res.status(400).json({ error: "Title and testType are required" });
    }

    const exam = await prisma.mockExam.create({
      data: {
        title,
        description: description || null,
        testType,
        listeningQuestions: listeningQuestions || [],
        readingQuestions: readingQuestions || [],
        writingQuestions: writingQuestions || [],
        speakingQuestions: speakingQuestions || [],
        difficulty: difficulty || null,
        isActive: true,
      },
    });

    return res.status(201).json({ id: exam.id, exam });
  } catch (err) {
    return next(err);
  }
};
