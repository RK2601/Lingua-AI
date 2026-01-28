import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import { getMe, updateMe, getStats, getProgress } from "../controllers/userController";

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

router.get("/me", authenticate, getMe);
router.put(
  "/me",
  authenticate,
  validate(
    z.object({
      fullName: z.string().min(2).max(100).optional(),
      avatar: z.string().url().optional(),
      profile: z
        .object({
          testType: z.string().optional(),
          targetScore: z.number().int().optional(),
          testDate: z.string().optional(),
          studyHoursPerWeek: z.number().int().optional(),
          currentLevel: z.string().optional(),
        })
        .optional(),
    })
  ),
  updateMe
);

router.get("/me/stats", authenticate, getStats);
router.get("/me/progress", authenticate, getProgress);

export default router;
