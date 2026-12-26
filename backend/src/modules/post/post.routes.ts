import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { createPost, getAllPosts, getSinglePost, editPost, deletePost, categoryFeed } from "./post.controller.js";

const router = Router();


router.post("/posts", protectRoute, createPost);

router.get("/posts", protectRoute, getAllPosts);

router.get("/posts/:postId", protectRoute, getSinglePost);

router.patch("/posts/:postId", protectRoute, editPost);

router.delete("/posts/:postId", protectRoute, deletePost);

// get category feed endpoints:- down here

router.get("/posts/category/:postType", protectRoute, categoryFeed);




export default router;