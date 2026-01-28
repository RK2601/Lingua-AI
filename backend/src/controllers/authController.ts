import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import prisma from "../lib/prisma";
import { hashPassword, comparePassword } from "../lib/password";
import { signAccessToken, signRefreshToken, verifyToken } from "../lib/jwt";
import { HttpError } from "../middleware/errorHandler";
import {
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "../services/emailService";

const createToken = () => crypto.randomBytes(32).toString("hex");

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, fullName } = req.body as {
      email: string;
      password: string;
      fullName: string;
    };

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new HttpError(409, "Email already registered");
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName,
        profile: { create: {} },
      },
      select: {
        id: true,
        email: true,
        fullName: true,
      },
    });

    const verificationToken = createToken();
    await prisma.emailVerificationToken.create({
      data: {
        userId: user.id,
        token: verificationToken,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60), // 1 hour
      },
    });

    try {
      await sendVerificationEmail(email, verificationToken);
    } catch {
      // Email failures shouldn't block registration
    }

    return res.status(201).json({
      message: "Registration successful. Please verify your email.",
      userId: user.id,
    });
  } catch (err) {
    return next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body as { email: string; password: string };

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new HttpError(401, "Invalid credentials");
    }

    const ok = await comparePassword(password, user.passwordHash);
    if (!ok) {
      throw new HttpError(401, "Invalid credentials");
    }

    if (!user.isVerified) {
      throw new HttpError(403, "Email not verified");
    }

    const payload = {
      userId: user.id,
      email: user.email,
      subscriptionType: user.subscriptionType,
    };

    const token = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return res.json({
      token,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatarUrl,
        subscriptionType: user.subscriptionType,
        subscriptionStatus: user.subscriptionStatus,
        isVerified: user.isVerified,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const verifyEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { token } = req.body as { token: string };

    const record = await prisma.emailVerificationToken.findUnique({
      where: { token },
    });
    if (!record) {
      throw new HttpError(404, "Token not found");
    }

    if (record.usedAt) {
      throw new HttpError(409, "Email already verified");
    }

    if (record.expiresAt < new Date()) {
      throw new HttpError(400, "Token expired");
    }

    await prisma.$transaction([
      prisma.emailVerificationToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      prisma.user.update({
        where: { id: record.userId },
        data: { isVerified: true, emailVerifiedAt: new Date() },
      }),
    ]);

    return res.json({ message: "Email verified successfully" });
  } catch (err) {
    return next(err);
  }
};

export const forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body as { email: string };
    const user = await prisma.user.findUnique({ where: { email } });

    if (user) {
      const resetToken = createToken();
      await prisma.passwordResetToken.create({
        data: {
          userId: user.id,
          token: resetToken,
          expiresAt: new Date(Date.now() + 1000 * 60 * 60),
          ipAddress: req.ip,
          userAgent: req.headers["user-agent"],
        },
      });

      try {
        await sendPasswordResetEmail(user.email, resetToken);
      } catch {
        // Do not reveal email delivery issues
      }
    }

    return res.json({ message: "Password reset email sent" });
  } catch (err) {
    return next(err);
  }
};

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { token, newPassword } = req.body as {
      token: string;
      newPassword: string;
    };

    const record = await prisma.passwordResetToken.findUnique({
      where: { token },
    });
    if (!record) {
      throw new HttpError(404, "Token not found");
    }
    if (record.usedAt) {
      throw new HttpError(400, "Token already used");
    }
    if (record.expiresAt < new Date()) {
      throw new HttpError(400, "Token expired");
    }

    const passwordHash = await hashPassword(newPassword);
    await prisma.$transaction([
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
    ]);

    return res.json({ message: "Password reset successfully" });
  } catch (err) {
    return next(err);
  }
};

export const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { refreshToken: token } = req.body as { refreshToken: string };
    if (!token) {
      throw new HttpError(400, "Refresh token is required");
    }

    const decoded = verifyToken(token);
    const newToken = signAccessToken(decoded);
    const newRefreshToken = signRefreshToken(decoded);

    return res.json({ token: newToken, refreshToken: newRefreshToken });
  } catch (err) {
    return next(err);
  }
};

export const logout = async (_req: Request, res: Response) => {
  return res.json({ message: "Logged out successfully" });
};
