import { Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "./auth";

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const admin = await prisma.adminUser.findUnique({ where: { userId } });
  if (!admin || !admin.isActive) {
    return res.status(403).json({ error: "Admin access required" });
  }

  return next();
};
