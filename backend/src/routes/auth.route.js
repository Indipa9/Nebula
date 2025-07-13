import express from "express";
import { signup, login, logout } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// POST routes for authentication
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.put("update-profile",protectRoute,updateProfile);

// Optional: Add GET routes for testing
router.get("/test", (req, res) => {
    res.json({ message: "Auth routes are working!" });
});

export default router;