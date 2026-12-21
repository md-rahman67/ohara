import type { Request, Response, NextFunction } from "express";
import { getAllUniversities } from "./university.service.js";
import ExpressError from "../../utils/ExpressError.js";

/** GET /api/universities returns a list of all universities. */

export const allUniversities = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const universities = await getAllUniversities();
        res.status(200).json({ message: "Universities found", data: universities });
    } catch (error) {
        next(error);
    }
}