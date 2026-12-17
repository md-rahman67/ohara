import joi from "joi";

export const registerSchema = joi.object({
    name: joi.string().min(3).max(30).required(),
    email: joi.string().email().required().trim().lowercase(),
    password: joi.string().min(8).required()
}).required();

export const loginSchema = joi.object({
    email: joi.string().email().required().trim().lowercase(),
    password: joi.string().min(8).required()
}).required();