import type { Request, Response } from "express";
import ExpressError from "../../utils/ExpressError.js";
import { likeService } from "./like.service.js";
import mongoose from "mongoose";

export const likeController = async (req: Request, res: Response) => {
    const userId = res.locals.userId;
    if (!userId) {
        throw new ExpressError(401, "please login first to perform this action");
    }

    const postId = req.params.postId;

    if (typeof postId !== 'string') {
        throw new ExpressError(400, "Invalid post Type");
    }

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ExpressError(400, "Invalid post ID");
    }

    const likeOrNot = await likeService(userId, postId);

    res.status(200).json({
        message: likeOrNot ? "Post liked successfully" : "Post unliked successfully",
        isLiked: likeOrNot
    });
}