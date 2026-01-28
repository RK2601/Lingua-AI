import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import { createPresignedUrl } from "../controllers/fileController";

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
  "/files/presign",
  authenticate,
  validate(
    z.object({
      fileName: z.string().min(1),
      contentType: z.string().min(1),
    })
  ),
  createPresignedUrl
);

export default router;
