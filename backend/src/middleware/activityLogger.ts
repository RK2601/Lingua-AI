import { Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "./auth";

export const activityLogger = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  res.on("finish", () => {
    if (!req.user?.userId) return;

    prisma.activityLog
      .create({
        data: {
          userId: req.user.userId,
          action: `${req.method} ${req.path}`,
          resourceType: "api",
          resourceId: null,
          details: {
            status: res.statusCode,
          },
          ipAddress: req.ip,
          userAgent: req.headers["user-agent"],
        },
      })
      .catch(() => undefined);
  });

  next();
};
