import Groq from "groq-sdk";

export async function generateContent(prompt) {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        throw new Error("GROQ_API_KEY is not set in environment variables");
    }

    // Initialize inside function so dotenv has already loaded
    const client = new Groq({ apiKey });

    const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            { role: "user", content: prompt }
        ],
    });

    return response.choices[0].message.content;
}