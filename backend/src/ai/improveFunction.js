import { askGemini } from "./aiService.js";
import { buildImprovePrompt } from "./buildImprovePrompt.js";
import { getIO } from "../utils/SocketConnect.js";
export const improveFunction = async (func) => {
const ioo = getIO()
ioo.emit("load-imp-func",{
            value:47
        })
    const prompt = buildImprovePrompt(func);
ioo.emit("load-imp-func",{
            value:48
        })
    return await askGemini(prompt);

};