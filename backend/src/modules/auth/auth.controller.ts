import type { Request, Response } from "express";
import ExpressError from "../../utils/ExpressError.js";
import { registerSchema, loginSchema } from "./auth.validator.js";
import { createUser, authenticateUser } from "./auth.service.js";
import { User } from "../user/user.model.js";
import { Post } from "../post/post.model.js";

/** POST /api/auth/register creates a user with a hashed password. */
export const registerUser = async (req: Request, res: Response) => {
    const { error, value } = registerSchema.validate(req.body);

    if (error) {
        throw new ExpressError(400, error.details[0]?.message || "Invalid input");
    }

    const { name, email, password, universityId } = value;

    await createUser(name, email, password, universityId);

    res.status(201).json({ message: "User created successfully" });
};

/** POST /api/auth/login checks the credentials and sets the token cookie. */
export const loginUser = async (req: Request, res: Response) => {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
        throw new ExpressError(400, error.details[0]?.message || "Invalid input");
    }

    const { email, password } = value;
    const token: string = await authenticateUser(email, password);

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(200).json({ message: "User logged in successfully" });
};

/** POST /api/auth/logout clears the token cookie. */
export const logoutUser = async (req: Request, res: Response) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });
        res.status(200).json({ message: "User logged out successfully" });
    } catch (err) {
        console.error(err);
        throw new ExpressError(500, "Server error");
    }
}

/** GET /api/auth/me returns the authenticated user's ID. */
export const getMe = async (req: Request, res: Response) => {
    const userId = res.locals.userId;
    const user = await User.findById(userId).populate('universityId');
    const allPostsCount = await Post.countDocuments({ author: userId });
    res.status(200).json({
        message: "You are authenticated",
        user,
        postsCount: allPostsCount
    });
};
