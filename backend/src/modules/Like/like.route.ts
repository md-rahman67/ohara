import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { likeController } from '../Like/like.controller.js';

const router = Router();

router.post("/posts/:postId/like", protectRoute, likeController)

export default router;