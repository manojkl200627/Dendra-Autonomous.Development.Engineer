import { analyzeFunctions } from "./analyzeFunctions.js";
import { getIO } from "../utils/SocketConnect.js";
const MAX_FUNCTIONS_PER_BATCH = 20;

export const analyzeProjectInBatches = async (functions) => {
const io = getIO()
    const analysis = [];
const totalBatches = Math.ceil(
    functions.length / MAX_FUNCTIONS_PER_BATCH
);
    for (let i = 0; i < functions.length; i += MAX_FUNCTIONS_PER_BATCH) {

        const batch = functions.slice(i, i + MAX_FUNCTIONS_PER_BATCH);

        io.emit("batchReview",{
            batch:`Analyzing batch ${i / MAX_FUNCTIONS_PER_BATCH + 1}/${totalBatches} (${batch.length} functions)`
        })
        console.log(
            `Analyzing batch ${i / MAX_FUNCTIONS_PER_BATCH + 1}/${totalBatches} (${batch.length} functions)`
        );

        const result = await analyzeFunctions(batch);

        analysis.push(...result);
    }

    return analysis;
};