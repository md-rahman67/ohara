import type { Request, Response } from "express";
import { postValidator } from "./post.validator.js";
import ExpressError from "../../utils/ExpressError.js";
import { creatingPost, gettingPosts, gettingSinglePost } from "./post.service.js";
import mongoose from "mongoose";

export const createPost = async (req: Request, res: Response) => {
    const { error, value } = postValidator.validate(req.body);

    if (error) {
        throw new ExpressError(400, error.details[0]?.message || "Invalid input");
    }

    const { postType } = value;

    if (!postType || !["thought", "link", "confession", "meme"].includes(postType)) {
        throw new ExpressError(400, "invalid post type");
    }

    const userId = res.locals.userId;

    const newPost = await creatingPost(postType, value, userId);

    res.status(201).json({ message: "Post created successfully", post: newPost });
}

export const getAllPosts = async (req: Request, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to access this campus Feed");
    }

    const posts = await gettingPosts(userId);

    res.status(200).json({ message: "Posts fetched successfully", posts: posts });
}

export const getSinglePost = async (req: Request<{ postId: string }>, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to access this post");
    }

    const { postId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ExpressError(400, "Invalid post ID");
    }

    const post = await gettingSinglePost(postId, userId);

    res.status(200).json({ message: "single post  fetched Successfully", post: post });
}