import express from 'express';
import {
    getUserProfile,
    login,
    logout,
    register,
    resetPassword,
    sendResetOtp,
    sendVerifyOtp,
    verifyEmail
} from "./user.controller.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import {authLimiter} from "../middleware/rateLimit.js";



const router = express.Router();


router.route("/register").post(authLimiter,register);

router.route("/login").post(authLimiter,login);

router.route("/logout").post(logout);

router.route("/profile").get(isAuthenticated, getUserProfile);
router.route("/verify-otp").post(isAuthenticated, sendVerifyOtp);
router.route("/verify-email").post(isAuthenticated, verifyEmail);
router.route("/reset-otp").post(isAuthenticated, sendResetOtp);
router.route("/reset-password").post(isAuthenticated, resetPassword);


export default router;

