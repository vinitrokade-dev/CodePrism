import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

export const visualizeCode = async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        message: "Code and language are required",
      });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error("GROQ_API_KEY is not set in environment variables");
    }

    const client = new Groq({ apiKey });

    const prompt = `
You are a code execution visualizer.
Analyze the following ${language} code and return a step-by-step execution trace.

STRICT RULES:
- Trace every single line execution
- Track all variable changes at every step
- Capture all output (print/console.log etc)
- Describe what is happening in plain simple English for each step
- Maximum 30 steps
- Return ONLY valid JSON
- NO markdown, NO backticks, NO explanation outside JSON

CODE:
${code}

Return this EXACT JSON format and nothing else:
{
  "language": "${language}",
  "totalSteps": <number>,
  "steps": [
    {
      "step": <number>,
      "line": <line number>,
      "description": "<plain English explanation>",
      "variables": { "<varName>": <value> },
      "output": "<console output at this step or null>"
    }
  ]
}
`;

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "user", content: prompt }
      ],
    });

    const rawText = response.choices[0].message.content.trim();

    // Strip markdown backticks if model adds them
    const cleanText = rawText
      .replace(/^```json\n?/, "")
      .replace(/^```\n?/, "")
      .replace(/\n?```$/, "")
      .trim();

    // Parse JSON
    const parsed = JSON.parse(cleanText);

    if (!parsed.steps || !Array.isArray(parsed.steps)) {
      return res.status(500).json({
        success: false,
        message: "AI returned invalid visualization data",
      });
    }

    return res.status(200).json({
      success: true,
      language: parsed.language,
      totalSteps: parsed.totalSteps,
      steps: parsed.steps,
    });

  } catch (error) {
    console.error("Visualize Error:", error);

    if (error instanceof SyntaxError) {
      return res.status(500).json({
        success: false,
        message: "AI returned invalid JSON. Please try again.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};