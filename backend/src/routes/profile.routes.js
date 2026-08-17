import express from "express";
import {
  getUserProfile,
  getReviewHistory,
  updateUserProfile,
  getReviewStats,
  deleteReview,
} from "../controller/profile.controller.js";
import verifyToken from "../middleware/Auth.middleware.js";

const router = express.Router();

// All routes are protected - require authentication
router.use(verifyToken);

// Get user profile
router.get("/", getUserProfile);

// Get review history (paginated) 
router.get("/history", getReviewHistory);

// Get review statistics
router.get("/stats", getReviewStats);

// Update user profile
router.put("/update", updateUserProfile);

// Delete a specific review
router.delete("/review/:id", deleteReview);

export default router;