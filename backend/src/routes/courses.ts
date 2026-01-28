import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/admin";
import { HttpError } from "../middleware/errorHandler";
import {
  createCourse,
  listCourses,
  generateCourseStructure,
} from "../controllers/courseController";

const router = Router();

const validate =
  (schema: z.ZodSchema) => (req: any, _res: any, next: any) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(
        new HttpError(400, "Invalid input", { issues: result.error.issues })
      );
    }
    req.body = result.data;
    return next();
  };

// Public routes
router.get("/courses", listCourses);

// Admin routes
router.post(
  "/admin/courses",
  authenticate,
  requireAdmin,
  validate(
    z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      testType: z.string().optional(),
      section: z.string().optional(),
      difficulty: z.string().optional(),
      isFree: z.boolean().optional(),
      requiredSubscription: z.string().optional(),
      thumbnailUrl: z.string().url().optional(),
      introVideoUrl: z.string().url().optional(),
      estimatedHours: z.number().optional(),
      modules: z
        .array(
          z.object({
            title: z.string(),
            description: z.string().optional(),
            orderNumber: z.number(),
            lessons: z
              .array(
                z.object({
                  title: z.string(),
                  content: z.string().optional(),
                  orderNumber: z.number(),
                  videoUrl: z.string().url().optional(),
                  audioUrl: z.string().url().optional(),
                  estimatedMinutes: z.number().optional(),
                  lessonType: z.string().optional(),
                })
              )
              .optional(),
          })
        )
        .optional(),
    })
  ),
  createCourse
);

router.post(
  "/admin/courses/generate-structure",
  authenticate,
  requireAdmin,
  validate(
    z.object({
      skill: z.string().min(1),
      courseTitle: z.string().optional(),
      targetAudience: z.string().optional(),
      courseLength: z.number().optional(),
      weeksDuration: z.number().optional(),
      hoursPerWeek: z.number().optional(),
    })
  ),
  generateCourseStructure
);

export default router;
