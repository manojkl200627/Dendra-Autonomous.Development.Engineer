import { askGemini } from "./aiService.js";
import { buildImprovePrompt } from "./buildImprovePrompt.js";

export const improveFunction = async (func) => {

    const prompt = buildImprovePrompt(func);

    return await askGemini(prompt);

};