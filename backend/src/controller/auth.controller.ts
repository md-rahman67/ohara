import type { Request, Response } from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { registerSchema } from "../validators/auth.validator.js";


export const registerUser = async (req: Request, res: Response) => {
    const {error, value} = registerSchema.validate(req.body);

    if(error) {
        return res.status(400).json({error: error.details[0]?.message});
    }

    const {name, email, password} = value;

    const existingUser = await User.findOne({email});

    if(existingUser) {
        return res.status(400).json({error: "User already exists"});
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