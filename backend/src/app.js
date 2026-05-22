import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";
import authRoutes from "./routes/auth.routes.js";
import visualizeRoutes from "./routes/visualize.routes.js"; 

const app = express();


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Server is up and running!" });
});

app.use("/ai", aiRoutes);
app.use("/auth", authRoutes);
app.use("/api", visualizeRoutes); 
export default app;