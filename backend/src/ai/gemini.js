// // // import { GoogleGenAI } from "@google/genai";






// // let currentKeyIndex = 1;
// // let gem = `GEMINI_API${currentKeyIndex}`
// // // console.log(currentKeyIndex);



// // import OpenAI from "openai";

// // const createClient = () => {
// //     return new OpenAI({
// //         apiKey: "sk-1NhOObd2631i42ymU0lehLsGBfJyJ9hhivv9VDH1CrxQBhEx",
// //         baseURL: "https://api.bluesminds.com/v1"
// //     });
// // };

// // let ai = createClient();

// // export const getAI = () => ai;

// // export const switchApiKey = () => {

// //     if(currentKeyIndex===90){
// //         currentKeyIndex=1
// //     }
// //     currentKeyIndex++;
// //     console.log(`Switching to API Key ${currentKeyIndex + 1}`);
// //     ai = createClient();

// // };




// import { GoogleGenAI } from "@google/genai";






// let currentKeyIndex = 0;
// const geminiApis = [
//     process.env.GEMINI_API1,
//     process.env.GEMINI_API2,
//     process.env.GEMINI_API3,
//     process.env.GEMINI_API4,
//     process.env.GEMINI_API5,
//     process.env.GEMINI_API6,
//     process.env.GEMINI_API7,
//     process.env.GEMINI_API8,
//     process.env.GEMINI_API9,
//     process.env.GEMINI_API10,
//     process.env.GEMINI_API11,
//     process.env.GEMINI_API12,
//     process.env.GEMINI_API13,
//     process.env.GEMINI_API14,
//     process.env.GEMINI_API15,
// ].filter(Boolean);

// console.log(currentKeyIndex);
// const createClient = () => {

//     return new GoogleGenAI({

//         apiKey: geminiApis[currentKeyIndex]

//     });

// };

// let ai = createClient();

// export const getAI = () => ai;

// export const switchApiKey = () => {

//     currentKeyIndex++;
//     console.log(`Switching to API Key ${currentKeyIndex + 1}`);
//     ai = createClient();

// };

// export const adfgh = () => console.log("==========================================================================================================================================================================================================================================================================================================================================="+currentKeyIndex);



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
    process.env.GEMINI_API15
].filter(Boolean);

if (geminiApis.length === 0) {
    throw new Error("No Gemini API keys found.");
}

console.log(
    `Gemini API keys loaded: ${geminiApis.length}`
);


const createClient = () => {

    const key = geminiApis[currentKeyIndex];

    console.log(
        `Using Gemini API Key ${currentKeyIndex + 1}`
    );

    return new GoogleGenAI({
        apiKey: key
    });
};


let ai = createClient();


export const getAI = () => {
    return ai;
};


export const switchApiKey = () => {

    currentKeyIndex =
        (currentKeyIndex + 1) % geminiApis.length;

    console.log(
        `🔄 Switching to API Key ${currentKeyIndex + 1}`
    );

    ai = createClient();

    return ai;
};


export const getCurrentKeyIndex = () => {
    return currentKeyIndex;
};

export const adfgh = () => console.log("==========================================================================================================================================================================================================================================================================================================================================="+currentKeyIndex);
