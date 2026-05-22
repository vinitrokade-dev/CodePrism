import { Router } from "express";
import { getResponse } from "../controller/ai.controller.js";
import optionalAuth from "../middleware/OptionalAuth.middleware.js";

const router = Router();

router.post("/get-review", optionalAuth, getResponse);

export default router;