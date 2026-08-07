import { GoogleGenAI } from "@google/genai";

const API_KEYS = [  "AQ.Ab8RN6J6NtBZzIqBLjXvTL4mdlgqP9kJWSoXw3VViA6_URadow",
                    "AQ.Ab8RN6EME9M9cSy9FvfHvcx2gMPkp1H5Dj4YaKufPRsAyon8Tf",
                    "AQ.Ab8RN6KRZP1nnQ-XwoGmxZ62m-NhT3H5yjPUG4HkE1pY9QHIiA",
                    "AQ.Ab8RN6I8QPq0Syfb4y6aeeyusS7XhOcOy9YexQgIDGgT33oJhg",
                    "AQ.Ab8RN6JhuJB4SvEXAPRFkAjit3hrTUCZsyx_9Oi_SnUxeTgmJQ",
                    "AQ.Ab8RN6KlhURUTazA9BgvIbcOl_kFFof3eOqVH1qV4ga_PrLaMg",
                    "AQ.Ab8RN6LOpH1s5pA7qpPO--MjqR6eZgH8bhPOs7VnrMJtHcfcjQ",


                    
                    "AQ.Ab8RN6L8yTrtFwxlGetfrrk-mJZySxggglEkh7hNcG9XKZK4Pw",
                    "AQ.Ab8RN6IkyyD9mT6nWicsBrHfZwrrFJXHIN6cL90o4KWdhnCZAw",
                    "AQ.Ab8RN6LTCe68kAJtlterJk9gAnoqgvxrr27fekW181P4SeSjjA",
                    "AQ.Ab8RN6IEOK4Vncxiwx3vOuLmvrG7HdKAJdtkGh_qUM1TwzyXCQ",
                    "AQ.Ab8RN6JpxjKRyK0VilNI1UoSms0GE0Ps5r9JDiMaQvU1Jt9J5A",
                    "AQ.Ab8RN6LrcXb78MHA6D3RVO_FeNLcyyqlEbqSoV8tu4H-xH5apA",

]

if (API_KEYS.length === 0) {
    throw new Error("No Gemini API keys found.");
}



let currentKeyIndex = 0;
console.log(currentKeyIndex);
const createClient = () => {

    return new GoogleGenAI({

        apiKey: API_KEYS[currentKeyIndex]

    });

};

let ai = createClient();

export const getAI = () => ai;

export const switchApiKey = () => {

    currentKeyIndex++;

    if (currentKeyIndex >= API_KEYS.length) {

        console.log("all api done return and checking from 1 index")
        currentKeyIndex = 0;

    }

    console.log(`Switching to API Key ${currentKeyIndex + 1}`);

    ai = createClient();

};