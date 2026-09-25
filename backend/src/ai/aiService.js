import {getAI,switchApiKey} from "./gemini.js";
import { getIO } from "../utils/SocketConnect.js";


export const askGemini = async (prompt) => {
    const ioo = getIO()
    let numberOfTry = 0;
    const maxTry = 150;


    while(numberOfTry<maxTry){
            ioo.emit("load-imp-func",{
            value:50
            })

    try {
        const response = await getAI().models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt
    });

        ioo.emit("load-imp-func",{
            value:53
        })


            return response.text;

        }
         catch (error) {
    console.log("FULL GEMINI ERROR STATUS:", error.status);
    console.log("FULL GEMINI ERROR MESSAGE:", error.message);
    console.log("FULL GEMINI ERROR DETAILS:", JSON.stringify(error, null, 2));

    const status = error.status;

    if (status === 429 || status === 503 || status === 500 || status === 401) {
        numberOfTry++;
        console.log("Current API unavailable. Switching...");
        switchApiKey();
        continue;
    }

    throw error;
}
}
       
};