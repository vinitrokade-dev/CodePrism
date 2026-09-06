import express from "express";
import { runPracticeCode } from "../controller/practice.controller.js";
import optionalAuth from "../middleware/OptionalAuth.middleware.js";

const router = express.Router();

router.post("/run", optionalAuth, runPracticeCode);

export default router;