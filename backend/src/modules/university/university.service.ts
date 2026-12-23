import ExpressError from "../../utils/ExpressError.js";
import { University } from "./university.model.js";
import mongoose from "mongoose";


export const getAllUniversities = async () => {
    const universities = await University.find();

    if (!universities || universities.length === 0) {
        throw new ExpressError(404, "No universities found");
    }

    return universities;
}

export const getUniversityById = async (id: string) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ExpressError(400, "Invalid university Id");
    }
    const university = await University.findById(id);

    if (!university) {
        throw new ExpressError(404, "no university found");
    }

    return university;
}