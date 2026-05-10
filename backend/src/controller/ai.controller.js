import { generateContent } from "../service/ai.service.js";
import fs from "fs";
import path from "path";
import CodeReview from "../models/codeReview.model.js"; // ← ADD THIS

const outputDir = path.resolve("outputs");
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

let fileCounter = 1;

function getFileExtension(prompt) {
    const p = prompt.toLowerCase();
    if (p.includes("html"))                               return "html";
    if (p.includes("css"))                                return "css";
    if (p.includes("python") || p.includes(".py"))        return "py";
    if (p.includes("java") && !p.includes("javascript"))  return "java";
    if (p.includes("javascript") || p.includes("js") || p.includes("node")) return "js";
    if (p.includes("typescript") || p.includes("ts"))     return "ts";
    if (p.includes("sql"))                                return "sql";
    if (p.includes("json"))                               return "json";
    if (p.includes("xml"))                                return "xml";
    if (p.includes("markdown") || p.includes(".md"))      return "md";
    if (p.includes("shell") || p.includes("bash") || p.includes(".sh")) return "sh";
    if (p.includes("c++") || p.includes("cpp"))           return "cpp";
    if (p.includes("c#") || p.includes("csharp"))         return "cs";
    if (p.includes("php"))                                return "php";
    if (p.includes("ruby") || p.includes(".rb"))          return "rb";
    if (p.includes("rust") || p.includes(".rs"))          return "rs";
    if (p.includes("go") || p.includes("golang"))         return "go";
    return "txt";
}

export const getResponse = async (req, res) => {
    try {
        const { prompt } = req.query;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        const response = await generateContent(prompt);

        // SAVE TO FILE
        const ext = getFileExtension(prompt);
        const fileName = `output_${fileCounter}.${ext}`;
        const filePath = path.join(outputDir, fileName);
        fs.writeFileSync(filePath, response);
        fileCounter++;

        //  SAVE TO MONGODB (new code) 
        const review = new CodeReview({
            code: prompt,       // what the user sent
            review: response,   // what AI replied
            language: ext,      // detected language
            status: "reviewed",
        });
        await review.save();
        // ──────────────────────────────────────────

        res.json({
            message: `File saved as ${fileName}`,
            filePath: filePath,
            extension: ext,
            response,
            savedId: review._id, // ← MongoDB ID of saved record
        });

    } catch (error) {
        console.error("Full error:", error);
        res.status(500).json({ error: error.message });
    }
};