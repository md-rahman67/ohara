import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { createPost, getAllPosts } from "./post.controller.js";

const router = Router();

router.post("/create", protectRoute, createPost);

router.get("/campusfeed", protectRoute, getAllPosts);


export default router;