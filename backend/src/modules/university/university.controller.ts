import type { Request, Response, NextFunction } from "express";
import { getAllUniversities, getUniversityById } from "./university.service.js";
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

export const oneUniversity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        if (typeof id === "string") {
            const university = await getUniversityById(id);
            res.status(200).json({ message: "University found", data: university });
        }
    } catch (error) {
        next(error);
    }
}