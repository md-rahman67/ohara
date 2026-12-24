import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { createPost } from "./post.controller.js";

const router = Router();

router.post("/create", protectRoute, createPost);


export default router;