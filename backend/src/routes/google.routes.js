import express from "express";
import { googleAuth } from "../controller/google.controller.js";

const router = express.Router();

router.post("/google", googleAuth);

export default router;