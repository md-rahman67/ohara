import { Router } from "express";
import { protectRoute } from "../../middleware/requireAuth.js";
import { getProfile } from "./user.controller.js";

const router = Router();

router.get("/users/profile", protectRoute, getProfile);


export default router;
