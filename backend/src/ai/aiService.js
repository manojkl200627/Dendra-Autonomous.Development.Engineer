import {getAI,switchApiKey} from "./gemini.js";

export const askGemini = async (prompt) => {
let numberOfTry = 0;
const maxTry = 100;
while(numberOfTry<maxTry){

    try {
             const response = await getAI().models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt
    });

    return response.text;


        } catch (error) {

            const status = error.status;

            if (status === 429 || status === 503 || status === 401) {
                numberOfTry++;
                console.log("Current API unavailable. Switching...");

                switchApiKey();

                continue;
            }

            throw error;
            
        }


}
        
   
};