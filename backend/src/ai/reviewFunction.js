import ai from "./gemini.js";
import { buildPrompt } from "./promptBuilder.js";

export const reviewFunction = async (func) => {

    const prompt = buildPrompt(func);


    let text = await askGemini(prompt);

    text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(text);
};