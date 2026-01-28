import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import {
  getQuestions,
  getQuestionById,
  submitPractice,
} from "../controllers/practiceController";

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

router.get("/questions", getQuestions);
router.get("/questions/:id", getQuestionById);
router.post(
  "/practice/submit",
  authenticate,
  validate(
    z.object({
      questionId: z.string().uuid(),
      userAnswer: z.any(),
      timeSpent: z.number().int().optional(),
    })
  ),
  submitPractice
);

export default router;
