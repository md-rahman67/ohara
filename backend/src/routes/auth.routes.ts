import { Router } from "express";
import { registerUser, loginUser, logoutUser } from "../controller/auth.controller.js";
import { protectRoute } from "../middleware/requireAuth.js";
import { limiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/register", registerUser);

router.post("/login", limiter, loginUser);

router.post("/logout", logoutUser);

/** GET /api/auth/me returns the authenticated user's ID. */
router.get("/me", protectRoute, (req, res) => {
   res.status(200).json({
      message: "You are authenticated",
      userId: res.locals.userId,
   });
});

export default router;