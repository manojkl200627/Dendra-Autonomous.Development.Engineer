import { buildAnalysisPrompt } from "./buildAnalysisPrompt.js";
import { askGemini } from "./aiService.js";
export const analyzeFunctions = async (functions) => {

    const prompt = buildAnalysisPrompt(functions);

    const MAX_RETRIES = 5;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {

        try {

            let text = await askGemini(prompt);
            
            
            if (!text || typeof text !== "string") {
                    throw new Error("Gemini returned an empty or invalid response.");
                }

            text = text
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            return JSON.parse(text);

        } catch (err) {

            if (
                err.status === 503 &&
                attempt < MAX_RETRIES
            ) {

                console.log(
                    `Retry ${attempt}/${MAX_RETRIES}...`
                );

                await new Promise(resolve =>
                    setTimeout(resolve, 3000)
                );

                continue;
            }

            throw err;

        }

    }

};