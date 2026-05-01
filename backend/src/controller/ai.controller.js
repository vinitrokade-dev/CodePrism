import { generateContent } from "../service/ai.service.js";
import fs from "fs";
import path from "path";

// create outputs folder if it doesn't exist
const outputDir = path.resolve("outputs");
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

let fileCounter = 1;

export const getResponse = async (req, res) => {
    try {
        const { prompt } = req.query;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        const response = await generateContent(prompt);

        // save response to a unique .js file
        const fileName = `output_${fileCounter}.js`;
        const filePath = path.join(outputDir, fileName);
        fs.writeFileSync(filePath, response);
        fileCounter++;

        res.json({
            message: `File saved as ${fileName}`,
            filePath: filePath,
            response,
        });

    } catch (error) {
        console.error("Full error:", error);
        res.status(500).json({ error: error.message });
    }
};