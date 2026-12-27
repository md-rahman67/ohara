import { Router } from "express";
import { registerUser, loginUser, logoutUser, getMe } from "./auth.controller.js";
import { protectRoute } from "../../middleware/requireAuth.js";
import { limiter } from "../../middleware/rateLimiter.js";

const router = Router();

router.post("/auth/register", registerUser);

router.post("/auth/login", limiter, loginUser);

router.post("/auth/logout", protectRoute, logoutUser);

router.get("/auth/me", protectRoute, getMe);

export default router;
