import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { getProfile, usersAllPosts } from "./user.controller.js";

const router = Router();

router.get("/users/profile", protectRoute, getProfile);

router.get("/users/all-posts", protectRoute, usersAllPosts);


export default router;
