import { Router } from "express";
import { getResponse } from "../controller/ai.controller.js";

const router = Router();

router.get("/", getResponse);

export default router;