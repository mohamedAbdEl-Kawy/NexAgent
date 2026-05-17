import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.gemini_api_key);

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
});

export async function geminiPlanningAgent(task) {
    const prompt = `
Return JSON only:
{"steps":[]}

Task:
${task}
`;

    const result = await model.generateContent(prompt);

    const text = result.response
        .text()
        .replace("```json", "")
        .replace("```", "")
        .trim();

    return JSON.parse(text).steps;
}
