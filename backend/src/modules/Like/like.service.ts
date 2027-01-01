import { User } from "../user/user.model.js"
import { Post } from "../post/post.model.js"
import ExpressError from "../../utils/ExpressError.js";
import { Like } from "./like.model.js";

export const likeService = async (userId: string, postId: string) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "User not found, please logged in first");
    }

    const post = await Post.findOne({
        _id: postId,
        universityId: user.universityId
    });

    if (!post) {
        throw new ExpressError(404, "Post not found");
    }

    const existingLike = await Like.findOne({
        user: user._id,
        post: post._id
    })

    let isLiked: boolean;
    if (existingLike) {
        await Like.deleteOne({
            user: user._id,
            post: post._id
        });
        isLiked = false;
    } else {
        await Like.create({
            user: user._id,
            post: post._id
        });
        isLiked = true;
    }

    return isLiked;
}