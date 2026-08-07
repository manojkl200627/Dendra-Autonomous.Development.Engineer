// export const improveFunction = async (
//     filePath,
//     original,
//     updated
// ) => {

//     const content = await fs.readFile(filePath, "utf8");

//     const newContent = content.replace(
//         original,
//         updated
//     );

//     await fs.writeFile(
//         filePath,
//         newContent
//     );
// };

import { askGemini } from "./aiService.js";
import { buildImprovePrompt } from "./buildImprovePrompt.js";

export const improveFunction = async (func) => {

    const prompt = buildImprovePrompt(func);

    return await askGemini(prompt);

};