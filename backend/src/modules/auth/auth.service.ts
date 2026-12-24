import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import ExpressError from "../../utils/ExpressError.js";
import { User } from "../user/user.model.js";
import { University } from "../university/university.model.js";


/** Creates a user after checking the email and hashing the password. */
export const createUser = async (name: string, email: string, password: string, universityId: string) => {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new ExpressError(409, "User already exists");
    }

    const university = await University.findById(universityId);

    if (!university) {
        throw new ExpressError(404, "University not found");
    }

    const hashedPassword: string = await bcrypt.hash(password, 12);
    const user = new User({
        name,
        email, password: hashedPassword,
        universityId
    });

    await user.save();
};

/** Checks the credentials and returns a signed login token. */
export const authenticateUser = async (email: string, password: string) => {
    // User queries hide the password hash by default. Login needs it for comparison.
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new ExpressError(401, "Invalid email or password");
    }

    const isMatch: boolean = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new ExpressError(401, "Invalid email or password");
    }

    const secret: string | undefined = process.env.JWT_SECRET;
    if (!secret) {
        throw new ExpressError(500, "JWT_SECRET is missing or empty");
    }

    return jwt.sign({ userId: user._id }, secret, { expiresIn: "7d" });
};
