
import { GoogleGenAI } from "@google/genai";

let currentKeyIndex = 0;

const geminiApis = [
    process.env.GEMINI_API1,
    process.env.GEMINI_API2,
    process.env.GEMINI_API3,
    process.env.GEMINI_API4,
    process.env.GEMINI_API5,
    process.env.GEMINI_API6,
    process.env.GEMINI_API7,
    process.env.GEMINI_API8,
    process.env.GEMINI_API9,
    process.env.GEMINI_API10,
    process.env.GEMINI_API11,
    process.env.GEMINI_API12,
    process.env.GEMINI_API13,
    process.env.GEMINI_API14,
    process.env.GEMINI_API15,
    process.env.GEMINI_API16,
    process.env.GEMINI_API17,
    process.env.GEMINI_API18,
    process.env.GEMINI_API19,
    process.env.GEMINI_API20,
    process.env.GEMINI_API21,
    process.env.GEMINI_API22,
    process.env.GEMINI_API23,
    process.env.GEMINI_API24,
    process.env.GEMINI_API25
].filter(Boolean);

if (geminiApis.length === 0) {
    throw new Error("No Gemini API keys found.");
}

console.log(`Gemini API keys loaded: ${geminiApis.length}`);

const createClient = () => {

    const key = geminiApis[currentKeyIndex];

    // console.log(
    //     `Using Gemini API Key ${currentKeyIndex + 1}`
    // );

    return new GoogleGenAI({
        apiKey: key
    });
};


let ai = createClient();


export const getAI = () => {
    return ai;
};


export const switchApiKey = () => {

    currentKeyIndex = (currentKeyIndex + 1) % geminiApis.length;

    console.log(`Switching to API Key ${currentKeyIndex + 1}`);

    ai = createClient();

    return ai;
};


export const getCurrentKeyIndex = () => {
    return currentKeyIndex;
};

