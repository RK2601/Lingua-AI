import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";
import {
  listPosts,
  createPost,
  likePost,
  listComments,
  createComment,
} from "../controllers/communityController";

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

router.get("/community/posts", listPosts);
router.post(
  "/community/posts",
  authenticate,
  validate(
    z.object({
      title: z.string().optional(),
      content: z.string().min(1),
      type: z.string().min(1),
      images: z.array(z.string().url()).optional(),
    })
  ),
  createPost
);

router.post("/community/posts/:postId/like", authenticate, likePost);
router.get("/community/posts/:postId/comments", listComments);
router.post(
  "/community/posts/:postId/comments",
  authenticate,
  validate(
    z.object({
      content: z.string().min(1),
      parentCommentId: z.string().optional(),
    })
  ),
  createComment
);

export default router;
