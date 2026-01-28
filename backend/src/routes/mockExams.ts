import { Router } from "express";
import { z } from "zod";
import { listMockExams, getMockExam, createMockExam } from "../controllers/mockExamController";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/admin";
import { HttpError } from "../middleware/errorHandler";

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

router.get("/mock-exams", authenticate, listMockExams);
router.get("/mock-exams/:id", authenticate, getMockExam);
router.post(
  "/admin/mock-exams",
  authenticate,
  requireAdmin,
  validate(
    z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      testType: z.string(),
      listeningQuestions: z.array(z.string().uuid()).optional(),
      readingQuestions: z.array(z.string().uuid()).optional(),
      writingQuestions: z.array(z.string().uuid()).optional(),
      speakingQuestions: z.array(z.string().uuid()).optional(),
      difficulty: z.string().optional(),
    })
  ),
  createMockExam
);

export default router;
