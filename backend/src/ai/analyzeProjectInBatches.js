import { analyzeFunctions } from "./analyzeFunctions.js";

const MAX_FUNCTIONS_PER_BATCH = 20;

export const analyzeProjectInBatches = async (functions) => {

    const analysis = [];

    for (let i = 0; i < functions.length; i += MAX_FUNCTIONS_PER_BATCH) {

        const batch = functions.slice(i, i + MAX_FUNCTIONS_PER_BATCH);

        console.log(
            `Analyzing batch ${i / MAX_FUNCTIONS_PER_BATCH + 1} (${batch.length} functions)`
        );

        const result = await analyzeFunctions(batch);

        analysis.push(...result);
    }

    return analysis;
};