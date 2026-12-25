import ExpressError from "../../utils/ExpressError.js";
import { User } from "../user/user.model.js";
import { University } from "../university/university.model.js";
import { Post } from "./post.model.js";

export const creatingPost = async (postType: string, value: any, userId: string) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "User not found");
    }

    const post = await Post.create({
        ...value,
        author: user._id,
        universityId: user.universityId
    });

    return post;
}