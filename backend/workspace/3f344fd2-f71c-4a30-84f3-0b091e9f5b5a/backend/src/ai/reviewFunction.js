import ai from "./gemini.js";
import { buildPrompt } from "./promptBuilder.js";

export const reviewFunction = async (func) => {

    const prompt = buildPrompt(func);

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
    });

    let text = response.text;

    text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(text);
};