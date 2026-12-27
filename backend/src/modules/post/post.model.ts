import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true,
        trim: true,
    },
    // publicId: {
    //     type: String
    // }
})

const postSchema = new mongoose.Schema({
    postType: {
        type: String,
        enum: ["thought", "link", "confession", "meme"],
        required: true
    },
    author: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    universityId: {
        type: mongoose.Schema.ObjectId,
        ref: "University",
        required: true
    },
    text: {
        type: String,
        trim: true,
        maxLength: 2000,
        required: true
    },
    link: {
        type: String,
        trim: true,
        validate: {
            validator: (value: string) => {
                if (typeof value !== "string" || value.trim() === "") {
                    return false;
                }

                try {
                    const url = new URL(value);
                    return ["http:", "https:"].includes(url.protocol);
                } catch {
                    return false;
                }
            },
            message: "Please provide a valid HTTP or HTTPS link"
        }
    },
    images: {
        type: [imageSchema],
        default: undefined,
    }
}, { timestamps: true });

postSchema.set("toJSON", {
    transform: (_doc, ret) => {
        if (ret.postType === "confession") {
            delete (ret as { author?: unknown }).author;
        }
        return ret;
    }
})

postSchema.index({ universityId: 1, createdAt: -1 });

export const Post = mongoose.model('Post', postSchema);
