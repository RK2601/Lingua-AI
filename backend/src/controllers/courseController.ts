import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { HttpError } from "../middleware/errorHandler";
import { generateCourseStructure as generateStructure } from "../services/courseGeneratorService";

export const createCourse = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      description,
      testType,
      section,
      difficulty,
      isFree,
      requiredSubscription,
      thumbnailUrl,
      introVideoUrl,
      estimatedHours,
      modules,
    } = req.body as {
      title: string;
      description?: string;
      testType?: string;
      section?: string;
      difficulty?: string;
      isFree?: boolean;
      requiredSubscription?: string;
      thumbnailUrl?: string;
      introVideoUrl?: string;
      estimatedHours?: number;
      modules?: Array<{
        title: string;
        description?: string;
        orderNumber: number;
        lessons?: Array<{
          title: string;
          content?: string;
          orderNumber: number;
          videoUrl?: string;
          audioUrl?: string;
          estimatedMinutes?: number;
          lessonType?: string;
        }>;
      }>;
    };

    if (!title) {
      throw new HttpError(400, "Title is required");
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    // Check if slug exists
    const existing = await prisma.course.findUnique({ where: { slug } });
    if (existing) {
      throw new HttpError(400, "A course with this title already exists");
    }

    // Calculate total lessons
    const totalLessons = modules?.reduce(
      (sum, module) => sum + (module.lessons?.length || 0),
      0
    ) || 0;

    const course = await prisma.course.create({
      data: {
        title,
        description: description || null,
        slug,
        testType: testType || null,
        section: section || null,
        difficulty: difficulty || "beginner",
        isFree: isFree ?? true,
        requiredSubscription: requiredSubscription || null,
        thumbnailUrl: thumbnailUrl || null,
        introVideoUrl: introVideoUrl || null,
        estimatedHours: estimatedHours ? estimatedHours : null,
        totalLessons,
        isPublished: false,
      },
    });

    // Create modules and lessons if provided
    if (modules && modules.length > 0) {
      for (const moduleData of modules) {
        const module = await prisma.courseModule.create({
          data: {
            courseId: course.id,
            title: moduleData.title,
            description: moduleData.description || null,
            orderNumber: moduleData.orderNumber,
          },
        });

        if (moduleData.lessons && moduleData.lessons.length > 0) {
          for (const lessonData of moduleData.lessons) {
            await prisma.lesson.create({
              data: {
                moduleId: module.id,
                title: lessonData.title,
                content: lessonData.content || null,
                orderNumber: lessonData.orderNumber,
                videoUrl: lessonData.videoUrl || null,
                audioUrl: lessonData.audioUrl || null,
                estimatedMinutes: lessonData.estimatedMinutes || null,
                lessonType: lessonData.lessonType || null,
              },
            });
          }
        }
      }
    }

    return res.status(201).json({ id: course.id, course });
  } catch (err) {
    return next(err);
  }
};

export const listCourses = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      testType,
      section,
      difficulty,
      isPublished,
      limit = "50",
      offset = "0",
    } = req.query as {
      testType?: string;
      section?: string;
      difficulty?: string;
      isPublished?: string;
      limit?: string;
      offset?: string;
    };

    const take = Math.min(Number(limit), 100);
    const skip = Number(offset);

    const where: any = {};
    if (testType) where.testType = testType;
    if (section) where.section = section;
    if (difficulty) where.difficulty = difficulty;
    if (isPublished !== undefined) where.isPublished = isPublished === "true";

    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take,
        skip,
        include: {
          modules: {
            include: {
              lessons: true,
            },
          },
        },
      }),
      prisma.course.count({ where }),
    ]);

    return res.json({ courses, total });
  } catch (err) {
    return next(err);
  }
};

export const generateCourseStructure = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      skill,
      courseTitle,
      targetAudience,
      courseLength,
      weeksDuration,
      hoursPerWeek,
    } = req.body as {
      skill: string;
      courseTitle?: string;
      targetAudience?: string;
      courseLength?: number;
      weeksDuration?: number;
      hoursPerWeek?: number;
    };

    if (!skill) {
      throw new HttpError(400, "Skill is required");
    }

    const structure = await generateStructure({
      skill,
      courseTitle,
      targetAudience,
      courseLength,
      weeksDuration,
      hoursPerWeek,
    });

    return res.json({ structure });
  } catch (err) {
    return next(err);
  }
};
