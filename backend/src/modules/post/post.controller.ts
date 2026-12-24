import type { Request, Response } from "express";
import { postValidator } from "./post.validator.js";
import ExpressError from "../../utils/ExpressError.js";
import { creatingPost } from "./post.service.js";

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

    await creatingPost(postType, value, userId);

    res.status(201).json({ message: "Post created successfully" });
}