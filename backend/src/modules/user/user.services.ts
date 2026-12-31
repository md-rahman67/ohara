import ExpressError from "../../utils/ExpressError.js";
import { User } from "./user.model.js";
import { Post } from "../post/post.model.js";

export const getProfileService = async (userId: string) => {
    const user = await User.findById(userId).populate("universityId");

    if (!user) {
        throw new ExpressError(404, "User not found, please register yourself first");
    }

    if (!user.universityId) {
        throw new ExpressError(404, "University not found for this user");
    }

    return user;
}

export const usersAllPostsService = async (userId: string) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "User not found, please register yourself first");
    }

    if (!user.universityId) {
        throw new ExpressError(404, "University not found for this user");
    }

    const posts = await Post.find({ author: user._id });

    return posts;
}