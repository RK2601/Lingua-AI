import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import { getFileUrl, getUploadUrl } from "../services/s3Service";

export const createPresignedUrl = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { fileName, contentType } = req.body as {
      fileName: string;
      contentType: string;
    };

    const key = `uploads/${userId}/${Date.now()}-${fileName}`;
    const uploadUrl = await getUploadUrl(key, contentType);
    const fileUrl = getFileUrl(key);

    return res.json({ uploadUrl, key, fileUrl });
  } catch (err) {
    return next(err);
  }
};
