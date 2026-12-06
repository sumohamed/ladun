import { Router } from "express";
import {
	register,
	login,
	logout,
	forgetPassword,
	resetPassword,
	getUserProfile,
} from "../controllers/auth.controller.js";
import { protect } from "../middlewares/protect.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", protect, getUserProfile);
router.post("/forget-password", forgetPassword);
router.patch("/reset-password/:token", resetPassword);

export default router;
