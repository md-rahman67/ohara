import type { Request, Response } from "express";
import { User } from "./user.model.js";
import ExpressError from "../../utils/ExpressError.js";
import { getProfileService, usersAllPostsService } from "./user.services.js";


export const getProfile = async (req: Request, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to perform this action");
    }

    const user = await getProfileService(userId);
    res.status(200).json({ message: "User profile fetched successfully", user });
};

export const usersAllPosts = async (req: Request, res: Response) => {
    const userId = res.locals.userId;
    if (!userId) {
        throw new ExpressError(401, "please login first to perform this action");
    }

    const page: number = Number(req.query.page ?? 1);

    if (!Number.isInteger(page) || page < 1) {
        throw new ExpressError(400, "Invalid page number");
    }

    const result = await usersAllPostsService(userId, page);

    res.status(200).json({
        message: "User's all posts fetched successfully",
        currentPage: result.pagination.currentPage,
        limit: result.pagination.limit,
        totalPosts: result.pagination.totalPosts,
        hasNextPage: result.pagination.hasNextPage,
        allPosts: result.allPosts
    });
}
