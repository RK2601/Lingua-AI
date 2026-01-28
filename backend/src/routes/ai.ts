import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import {
  evaluateSpeakingHandler,
  evaluateWritingHandler,
  transcribeHandler,
} from "../controllers/aiController";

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
  "/evaluate-writing",
  authenticate,
  validate(
    z.object({
      text: z.string().min(1),
      taskPrompt: z.string().min(1),
      taskType: z.string().min(1),
    })
  ),
  evaluateWritingHandler
);

router.post(
  "/evaluate-speaking",
  authenticate,
  validate(
    z.object({
      audioUrl: z.string().url().optional(),
      transcript: z.string().min(1).optional(),
      taskPrompt: z.string().min(1),
      taskType: z.string().min(1),
    }).refine((data) => data.audioUrl || data.transcript, {
      message: "audioUrl or transcript is required",
      path: ["audioUrl"],
    })
  ),
  evaluateSpeakingHandler
);

router.post(
  "/transcribe",
  authenticate,
  validate(
    z.object({
      audioUrl: z.string().url(),
    })
  ),
  transcribeHandler
);

export default router;
