import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("API not found manoj");
}

const ai = new GoogleGenAI({
    apiKey
});

export default ai;