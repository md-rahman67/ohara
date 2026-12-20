import { Router } from "express";
import { registerUser, loginUser, logoutUser, getMe } from "./auth.controller.js";
import { protectRoute } from "../../middleware/requireAuth.js";
import { limiter } from "../../middleware/rateLimiter.js";

const router = Router();

router.post("/register", registerUser);

router.post("/login", limiter, loginUser);

router.post("/logout", logoutUser);

router.get("/me", protectRoute, getMe);

export default router;
