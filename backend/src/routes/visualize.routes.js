import express from "express";
import { visualizeCode } from "../controller/visualize.controller.js";
import verifyToken from "../middleware/Auth.middleware.js";

const router = express.Router();

// Protected route — user must be logged in
router.post("/visualize", verifyToken, visualizeCode);

export default router;