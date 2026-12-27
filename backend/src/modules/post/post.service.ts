import ExpressError from "../../utils/ExpressError.js";
import { User } from "../user/user.model.js";
import { University } from "../university/university.model.js";
import { Post } from "./post.model.js";

type PostType = "meme" | "thought" | "link" | "confession";

export const creatingPost = async (postType: string, value: any, userId: string) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "User not found");
    }

    if (!user.universityId) {
        throw new ExpressError(403, "please register yourself to your university to create posts");
    }

    const post = await Post.create({
        ...value,
        author: user._id,
        universityId: user.universityId
    });

    return post;
}

export const gettingPosts = async (userId: string, page: number) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "user not found, please login first");
    }

    if (!user.universityId) {
        throw new ExpressError(403, "Please register your university to access university feed");
    }

    const university = await University.findById(user.universityId);

    if (!university) {
        throw new ExpressError(403, "This user has not joined any university yet");
    }

    const limit = 10;
    const skip = (page - 1) * limit;

    const filter = {
        universityId: user.universityId
    };

    const totalPosts = await Post.countDocuments(filter);

    const allPosts = await Post.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit);

    return {
        allPosts,
        pagination: {
            currentPage: page,
            limit,
            totalPosts,
            hasNextPage: page * limit < totalPosts
        }
    };
}

export const gettingSinglePost = async (postId: string, userId: string) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "user not found, please login first");
    }

    const post = await Post.findOne({
        _id: postId,
        universityId: user.universityId
    });

    if (!post) {
        throw new ExpressError(404, "Post not found");
    }

    return post;
}

export const editPostService = async (postId: string, userId: string, value: any) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "user not found, please login first");
    }

    const post = await Post.findOne({
        _id: postId,
        author: user._id,
        universityId: user.universityId,
    });

    if (!post) {
        throw new ExpressError(404, "Post not found");
    }

    const { text, link } = value;

    if (!text && !link) {
        throw new ExpressError(400, "At least one of text or link is required");
    }


    if (["thought", "meme", "confession"].includes(post.postType)) {
        if (link) {
            throw new ExpressError(400, "you're trying edit Invalid field");
        }
        post.text = text || post.text;
    } else if (post.postType === "link") {
        post.link = link || post.link;
        post.text = text || post.text;
    }

    await post.save();
    return post;
}

export const deletePostService = async (postId: string, userId: string) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new ExpressError(404, "user not found, Please login first");
    }

    if (!user.universityId) {
        throw new ExpressError(403, "This user has not joined any university yet");
    }

    const post = await Post.findOneAndDelete({
        _id: postId,
        author: user._id,
        universityId: user.universityId
    });

    if (!post) {
        throw new ExpressError(404, "no post was found");
    }

    return post;
}

export const categoryFeedService = async (
    userId: string,
    postType: PostType,
    page: number
) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new ExpressError(401, "please login first");
    }

    if (!user.universityId) {
        throw new ExpressError(403, "Please register your university to access university feed");
    }

    const limit = 10;
    const skip = (page - 1) * limit;

    const filter = {
        postType: postType,
        universityId: user.universityId
    };

    const totalPosts = await Post.countDocuments(filter);

    const allPosts = await Post.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    return {
        allPosts,
        pagination: {
            currentPage: page,
            limit,
            totalPosts,
            hasNextPage: page * limit < totalPosts
        }
    };
}