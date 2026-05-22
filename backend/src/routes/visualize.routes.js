import express from "express";
import { visualizeCode } from "../controller/visualize.controller.js";
import optionalAuth from "../middleware/OptionalAuth.middleware.js";

const router = express.Router();

router.post("/visualize", optionalAuth, visualizeCode);

export default router;