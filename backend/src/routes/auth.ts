import { Router } from "express";
import { z } from "zod";
import {
  register,
  login,
  verifyEmail,
  forgotPassword,
  resetPassword,
  refreshToken,
  logout,
} from "../controllers/authController";
import { HttpError } from "../middleware/errorHandler";

const router = Router();

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[0-9]/, "Password must contain a number")
  .regex(/[^A-Za-z0-9]/, "Password must contain a special character");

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
  "/register",
  validate(
    z.object({
      email: z.string().email(),
      password: passwordSchema,
      fullName: z.string().min(2).max(100),
    })
  ),
  register
);

router.post(
  "/login",
  validate(
    z.object({
      email: z.string().email(),
      password: z.string().min(1),
    })
  ),
  login
);

router.post(
  "/verify-email",
  validate(
    z.object({
      token: z.string().min(1),
    })
  ),
  verifyEmail
);

router.post(
  "/forgot-password",
  validate(
    z.object({
      email: z.string().email(),
    })
  ),
  forgotPassword
);

router.post(
  "/reset-password",
  validate(
    z.object({
      token: z.string().min(1),
      newPassword: passwordSchema,
    })
  ),
  resetPassword
);

router.post(
  "/refresh",
  validate(
    z.object({
      refreshToken: z.string().min(1),
    })
  ),
  refreshToken
);

router.post("/logout", logout);

export default router;
