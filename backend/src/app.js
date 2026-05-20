import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";
import authRoutes from "./routes/auth.routes.js"
import { visualizeCode } from "./controller/visualize.controller.js";

const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({ message: "Server is up and running!" });
});

app.use("/ai", aiRoutes);
app.use("/auth",authRoutes);
app.use("/api",visualizeCode);
export default app;