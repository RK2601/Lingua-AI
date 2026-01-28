import { Router } from "express";
import { z } from "zod";
import multer from "multer";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/admin";
import { HttpError } from "../middleware/errorHandler";
import { adminAnalytics, createQuestion, listUsers } from "../controllers/adminController";
import {
  bulkImportQuestions,
  downloadImportTemplate,
  generateQuestionsWithAI,
  listQuestions,
} from "../controllers/contentController";

const router = Router();

// Configure multer for file uploads (CSV files)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === "text/csv" || file.originalname.endsWith(".csv")) {
      cb(null, true);
    } else {
      cb(new Error("Only CSV files are allowed"));
    }
  },
});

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

// User management
router.get("/admin/users", authenticate, requireAdmin, listUsers);
router.get("/admin/analytics", authenticate, requireAdmin, adminAnalytics);

// Question management
router.get("/admin/questions", authenticate, requireAdmin, listQuestions);
router.post(
  "/admin/questions",
  authenticate,
  requireAdmin,
  validate(
    z.object({
      section: z.string(),
      type: z.string(),
      difficulty: z.string().optional(),
      content: z.any(),
      correctAnswer: z.any().optional(),
      explanation: z.string().optional(),
      audioUrl: z.string().url().optional(),
      imageUrl: z.string().url().optional(),
    })
  ),
  createQuestion
);

// Content creation - Bulk import
router.get(
  "/admin/import/template",
  authenticate,
  requireAdmin,
  downloadImportTemplate
);
router.post(
  "/admin/import/questions",
  authenticate,
  requireAdmin,
  upload.single("file"),
  bulkImportQuestions
);

// Content creation - AI generation
router.post(
  "/admin/generate/questions",
  authenticate,
  requireAdmin,
  validate(
    z.object({
      questionType: z.enum(["listening", "reading", "writing", "speaking"]),
      count: z.number().int().min(1).max(50).optional(),
      difficulty: z.enum(["easy", "medium", "hard"]).optional(),
      topics: z.array(z.string()).optional(),
      testType: z.string().optional(),
    })
  ),
  generateQuestionsWithAI
);

export default router;
