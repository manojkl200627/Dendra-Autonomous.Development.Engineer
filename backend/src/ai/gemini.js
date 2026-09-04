import { GoogleGenAI } from "@google/genai";






let currentKeyIndex = 1;
let gem = `GEMINI_API${currentKeyIndex}`
console.log(currentKeyIndex);
const createClient = () => {

    return new GoogleGenAI({

        apiKey: process.env.gem

    });

};

let ai = createClient();

export const getAI = () => ai;

export const switchApiKey = () => {

    currentKeyIndex++;
    console.log(`Switching to API Key ${currentKeyIndex + 1}`);
    ai = createClient();

};