import { Router } from "express";
import { getResponse } from "../controller/ai.controller.js";
import verifyToken from "../middleware/Auth.middleware.js"; 
const router = Router();

router.post("/get-review", verifyToken,getResponse);

export default router;