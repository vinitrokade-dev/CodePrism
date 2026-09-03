import express from "express";
import cors from "cors";
import aiRoutes        from "./routes/ai.routes.js";
import authRoutes      from "./routes/auth.routes.js";
import visualizeRoutes from "./routes/visualize.routes.js";
import historyRoutes   from "./routes/history.routes.js";   
import profileRoutes   from "./routes/profile.routes.js";   
import googleRoutes from "./routes/google.routes.js";
import practiceRoutes from "./routes/practice.routes.js"
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.json({ message: "Server is up!" }));

app.use("/ai",      aiRoutes);
app.use("/auth",    authRoutes);
app.use("/auth", googleRoutes); 
app.use("/api",     visualizeRoutes);
app.use("/history",historyRoutes);
app.use("/profile", profileRoutes);   
app.use("/practice",practiceRoutes)
app.post('/ai/get-reviews',async(req,res)=>{{
try{
res.json({
    response:"##code review/ai/working  okkkkk!!!",
    replace:true
});
}catch(err){
    res.send(500).json({error:err.message})
}
}
});
export default app;