import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "../middleware/auth";
import { HttpError } from "../middleware/errorHandler";

export const listPosts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { limit = "20", offset = "0", type } = req.query as {
      limit?: string;
      offset?: string;
      type?: string;
    };

    const where: any = { isPublished: true };
    if (type) where.postType = type;

    const take = Math.min(Number(limit), 50);
    const skip = Number(offset);

    const [posts, total] = await Promise.all([
      prisma.communityPost.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take,
        skip,
        include: { author: true },
      }),
      prisma.communityPost.count({ where }),
    ]);

    return res.json({
      posts: posts.map((post) => ({
        id: post.id,
        author: {
          id: post.author.id,
          name: post.author.fullName,
          avatar: post.author.avatarUrl,
        },
        title: post.title,
        content: post.content,
        type: post.postType,
        likesCount: post.likesCount,
        commentsCount: post.commentsCount,
        createdAt: post.createdAt,
      })),
      total,
    });
  } catch (err) {
    return next(err);
  }
};

export const createPost = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const { title, content, type, images } = req.body as {
      title?: string;
      content: string;
      type: string;
      images?: string[];
    };

    const post = await prisma.communityPost.create({
      data: {
        userId,
        title,
        content,
        postType: type,
        images: images ?? [],
      },
    });

    return res.status(201).json({ id: post.id });
  } catch (err) {
    return next(err);
  }
};

export const likePost = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const postId = req.params.postId;
    await prisma.communityPost.update({
      where: { id: postId },
      data: { likesCount: { increment: 1 } },
    });

    return res.json({ liked: true });
  } catch (err) {
    return next(err);
  }
};

export const listComments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const postId = req.params.postId;
    const comments = await prisma.postComment.findMany({
      where: { postId },
      orderBy: { createdAt: "asc" },
      include: { author: true },
    });

    return res.json({
      comments: comments.map((comment) => ({
        id: comment.id,
        author: {
          id: comment.author.id,
          name: comment.author.fullName,
          avatar: comment.author.avatarUrl,
        },
        content: comment.content,
        likesCount: comment.likesCount,
        createdAt: comment.createdAt,
      })),
    });
  } catch (err) {
    return next(err);
  }
};

export const createComment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new HttpError(401, "Unauthorized");
    }

    const postId = req.params.postId;
    const { content, parentCommentId } = req.body as {
      content: string;
      parentCommentId?: string;
    };

    const comment = await prisma.postComment.create({
      data: {
        postId,
        userId,
        content,
        parentCommentId,
      },
    });

    await prisma.communityPost.update({
      where: { id: postId },
      data: { commentsCount: { increment: 1 } },
    });

    return res.status(201).json({ id: comment.id });
  } catch (err) {
    return next(err);
  }
};
