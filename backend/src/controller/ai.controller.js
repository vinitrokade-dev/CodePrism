import { generateContent } from "../service/ai.service.js";

export const getResponse = async (req, res) => {
    try {
        const { prompt } = req.query;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        const response = await generateContent(prompt);
        res.json({ response });

    } catch (error) {
        console.error("Full error:", error); // <-- changed this line
        res.status(500).json({ error: error.message }); // <-- send actual error message
    }
};