import type { Request, Response } from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import ExpressError from "../utils/ExpressError.js";

import { registerSchema, loginSchema } from "../validators/auth.validator.js";


/** POST /api/auth/register creates a user with a hashed password. */
export const registerUser = async (req: Request, res: Response) => {
    const {error, value} = registerSchema.validate(req.body);

    if(error) {
        throw new ExpressError(400, error.details[0]?.message || "Invalid input");
    }

    const {name, email, password} = value;

    const existingUser = await User.findOne({email});

    if(existingUser) {
        throw new ExpressError(400, "User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new User({
        name,
        email,
        password: hashedPassword
    });

    await user.save();

    res.status(201).json({message: "User created successfully"});
};

/** POST /api/auth/login checks the credentials and sets the token cookie. */
export const loginUser = async (req: Request, res: Response) => {
    try {
        const {error, value} = loginSchema.validate(req.body);

        if(error) {
            throw new ExpressError(400, error.details[0]?.message || "Invalid input");
        }

        const {email, password} = value;

        // User queries hide the password hash by default. Login needs it for comparison.
        const user = await User.findOne({email}).select("+password");

        if(!user) {
            throw new ExpressError(400, "Invalid email or password");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch) {
            throw new ExpressError(400, "Invalid email or password");
        }

        const secret = process.env.JWT_SECRET;
        
        if (!secret) {
            throw new Error("JWT_SECRET is missing or empty");
        }

        const token = jwt.sign({userId: user._id}, secret, {expiresIn: "7d"});

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.json({message: "User logged in successfully"});
    } catch (err) {
        console.error(err);
        throw new ExpressError(400, "Server error");
    }
};

/** POST /api/auth/logout clears the token cookie. */
export const logoutUser = (req: Request, res: Response) => {
    try {
        res.clearCookie("token");
        res.status(200).json({message: "User logged out successfully"});
    } catch (err) {
        console.error(err);
        throw new ExpressError(500, "Server error");
    }
}
