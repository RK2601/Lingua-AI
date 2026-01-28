import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import {
  startTest,
  saveProgress,
  submitTest,
  getResult,
  getHistory,
  saveResultFeedback,
} from "../controllers/testController";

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

router.post(
  "/tests/start",
  authenticate,
  validate(
    z.object({
      testType: z.enum(["mock_exam", "practice", "component"]),
      mockExamId: z.string().uuid().optional(),
      section: z.string().optional(),
    })
  ),
  startTest
);

router.post(
  "/tests/save-progress",
  authenticate,
  validate(
    z.object({
      attemptId: z.string().uuid(),
      currentSection: z.string(),
      currentQuestion: z.number().int(),
    })
  ),
  saveProgress
);

router.post(
  "/tests/submit",
  authenticate,
  validate(
    z.object({
      attemptId: z.string().uuid(),
      answers: z.record(z.string(), z.any()),
    })
  ),
  submitTest
);

router.get("/tests/results/:resultId", authenticate, getResult);
router.post(
  "/tests/results/:resultId/feedback",
  authenticate,
  validate(
    z.object({
      aiFeedback: z.record(z.string(), z.any()).optional(),
      detailedScores: z.record(z.string(), z.any()).optional(),
      scores: z
        .object({
          overall: z.number().optional(),
          listening: z.number().optional(),
          reading: z.number().optional(),
          writing: z.number().optional(),
          speaking: z.number().optional(),
        })
        .optional(),
    })
  ),
  saveResultFeedback
);
router.get("/tests/history", authenticate, getHistory);

export default router;
