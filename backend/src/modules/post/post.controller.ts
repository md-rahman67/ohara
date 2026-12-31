import type { Request, Response } from "express";
import { postValidator, editPostValidator } from "./post.validator.js";
import ExpressError from "../../utils/ExpressError.js";
import { creatingPost, gettingPosts, gettingSinglePost, editPostService, deletePostService, categoryFeedService } from "./post.service.js";
import mongoose from "mongoose";

// Create Posts--------------------------------------------------------------------------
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

    if (!userId) {
        throw new ExpressError(401, "please login first to create a post");
    }

    const newPost = await creatingPost(postType, value, userId);

    res.status(201).json({ message: "Post created successfully", post: newPost });
}

// Get ALl Posts--------------------------------------------------------------------------

export const getAllPosts = async (req: Request, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to access this campus Feed");
    }

    const page: number = Number(req.query.page ?? 1);

    if (!Number.isInteger(page) || page < 1) {
        throw new ExpressError(400, "Invalid page number");
    }

    const allPosts = await gettingPosts(userId, page);

    res.status(200).json({
        message: "post Fetched",
        currentPage: allPosts.pagination.currentPage,
        limit: allPosts.pagination.limit,
        totalPosts: allPosts.pagination.totalPosts,
        hasNextPage: allPosts.pagination.hasNextPage,
        allPosts: allPosts.allPosts
    });
}

// Get single Post--------------------------------------------------------------------------
export const getSinglePost = async (req: Request<{ postId: string }>, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to perform this action");
    }

    const { postId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ExpressError(400, "Invalid post ID");
    }


    const post = await gettingSinglePost(postId, userId);

    const isMine: boolean = post.author.toString() === userId;

    res.status(200).json({ message: "single post  fetched Successfully", post: post, isMine });
}

// Edit Post--------------------------------------------------------------------------
export const editPost = async (req: Request<{ postId: string }>, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to perform this action");
    }

    const { postId } = req.params;
    const { error, value } = editPostValidator.validate(req.body);

    if (error) {
        throw new ExpressError(400, error.details[0]?.message || "Invalid input");
    }

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ExpressError(400, "Invalid post ID");
    }

    // Add your edit PATCH logic here
    const updatedPost = await editPostService(postId, userId, value);

    res.status(200).json({
        message: "Post Updated Successfully",
        post: updatedPost
    });
};

// Delete Post--------------------------------------------------------------------------
export const deletePost = async (req: Request<{ postId: string }>, res: Response) => {
    const userId = res.locals.userId;

    if (!userId) {
        throw new ExpressError(401, "please login first to perform this action")
    }

    const { postId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new ExpressError(400, "Invalid post Id");
    }

    // Add your DELETE logic here...
    const deletedPost = await deletePostService(postId, userId);

    res.status(200).json({ message: "Post deleted successfully", deletedPost });
}

// Get categorised Posts--------------------------------------------------------------------------
export const categoryFeed = async (req: Request<{ postType: string }>, res: Response) => {
    const userId = res.locals.userId;
    if (!userId) {
        throw new ExpressError(401, "please login first to access this feed");
    }

    type PostType = "meme" | "thought" | "link" | "confession";

    const { postType } = req.params;
    if (!["meme", "link", "thought", "confession"].includes(postType)) {
        throw new ExpressError(400, "you're trying to access invalid category");
    }

    const page: number = Number(req.query.page ?? 1);

    if (!Number.isInteger(page) || page < 1) {
        throw new ExpressError(400, "Invalid page number");
    }

    const allPosts = await categoryFeedService(userId, postType as PostType, page);

    res.status(200).json({
        message: "post Fetched",
        currentPage: allPosts.pagination.currentPage,
        limit: allPosts.pagination.limit,
        totalPosts: allPosts.pagination.totalPosts,
        hasNextPage: allPosts.pagination.hasNextPage,
        allPosts: allPosts.allPosts
    });
}