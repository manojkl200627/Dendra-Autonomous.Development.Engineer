// import {getAI} from "./gemini.js";
// import { getIO } from "../utils/SocketConnect.js";




// export const askGemini = async (prompt) => {
    
    
// const ioo = getIO()




// let numberOfTry = 0;
// const maxTry = 100;



// while(numberOfTry<maxTry){

//                 ioo.emit("load-imp-func",{
//                         value:50
//                         })


//     try {
//         const response = await getAI().models.generateContent({
//          model: "gemini-3.6-flash",
//          contents: prompt
//     });

// //     const response = await getAI().responses.create({
// //     model: "deepseek-ai/deepseek-v4-pro-0813",
// //     messages: prompt,
// //     temperature: 1,
// //     top_p: 0.95,
// //     max_tokens: 16384,
// //       seed: 42,
// //       chat_template_kwargs: {"thinking":false},
// //     stream: false
// // });


// ioo.emit("load-imp-func",{
//             value:53
//         })

// console.log(response)
//     return response.text;


//         } catch (error) {

//             const status = error.status;

//             if (status === 429 || status === 503 || status === 401) {
//                 numberOfTry++;
//                 console.log("Current API unavailable. Switching...");

//                 switchApiKey();

//                 continue;
//             }

//             throw error;
            
            
//         }


// }
         
// };







import {getAI,switchApiKey,adfgh} from "./gemini.js";
import { getIO } from "../utils/SocketConnect.js";
export const askGemini = async (prompt) => {
    const ioo = getIO()
let numberOfTry = 0;
const maxTry = 20;


while(numberOfTry<maxTry){
ioo.emit("load-imp-func",{
            value:50
        })
    try {
        const response = await getAI().models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt
    });
ioo.emit("load-imp-func",{
            value:53
        })
        adfgh()
    return response.text;


        } catch (error) {

            const status = error.status;

            if (status === 429 || status === 503 || status=== 500 || status === 401 && numberOfTry < 20) {
                numberOfTry++;
                console.log("Current API unavailable. Switching...");

                switchApiKey();

                continue;
            }

            throw error;
            
        }


}
         
};