import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { createPost, getAllPosts, getSinglePost, editPost } from "./post.controller.js";

const router = Router();


router.post("/posts", protectRoute, createPost);

router.get("/posts", protectRoute, getAllPosts);

router.get("/posts/:postId", protectRoute, getSinglePost)

router.patch("/posts/:postId", protectRoute, editPost)


export default router;