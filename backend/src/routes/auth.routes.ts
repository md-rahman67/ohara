import { Router } from "express";
import { registerUser, loginUser } from "../controller/auth.controller.js";
import { protectRoute } from "../middleware/requireAuth.js";

const router = Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/me", protectRoute, (req, res) => {
   res.status(200).json({
      message: "You are authenticated",
      userId: res.locals.userId,
   });
});

export default router;