// import path from "path";
// import { analyzeProject } from "../services/analyzeProjectService.js";
// import { improveFunction } from "../ai/improveFunction.js";
// import { applyFunctionReview } from "../services/applyReviewService.js";
// import { replaceFunction } from "../services/replaceFunctionService.js";
// export const improve = async (req, res) => {

//     try {

//         const {

//             projectId,

//             functionId

//         } = req.body;

//         const projectPath = path.join(

//             process.cwd(),

//             "workspace",

//             projectId

//         );

//         const project = await analyzeProject(projectPath);
        
// console.log("Requested functionId:", functionId);
// console.log("Type:", typeof functionId);

// console.log("Last function:", project.functions.at(-1));

// console.log(
//     "Found:",
//     project.functions.find(f => f.id === Number(functionId))
// );
//         const func = project.functions.find(
//                      f => f.id === Number(functionId)
//                 )  ;

//         if (!func) {

//             return res.status(404).json({

//                 success: false,

//                 message: "Function not found."

//             });

//         }

//        const improvedCode = await improveFunction(func);

//             await replaceFunction(
//                                         path.join(projectPath, func.file),
//                                                 func.source,
//                                             improvedCode
//                                                     );

//         return res.json({

//             success: true,

//             message: "Function improved successfully.",

//             improvedCode

//         });

//     } catch (err) {

//         return res.status(500).json({

//             success: false,

//             message: err.message

//         });

//     }

// };





import path from "path";
import crypto from "crypto";

import { loadAnalysis, saveAnalysis } from "../services/cacheAnalysisService.js";
import { improveFunction } from "../ai/improveFunction.js";
import { replaceFunction } from "../services/replaceFunctionService.js";

export const improve = async (req, res) => {

    try {

        const {
            projectId,
            functionId
        } = req.body;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        // Load cached analysis
        const project = await loadAnalysis(projectPath);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project analysis not found."
            });
        }

        const func = project.functions.find(
            f => f.id === Number(functionId)
        );

        if (!func) {
            return res.status(404).json({
                success: false,
                message: "Function not found."
            });
        }

        // Get improved function from Gemini
        const improvedCode = await improveFunction(func);

        // Create history array if not exists
        if (!func.history) {
            func.history = [];
        }

        // Store history
        const history = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            oldCode: func.source,
            newCode: improvedCode,
            status: "accepted"
        };

        func.history.push(history);

        // Update latest source
        func.source = improvedCode;

        // Replace in actual file
        await replaceFunction(
            path.join(projectPath, func.file),
            history.oldCode,
            history.newCode
        );

        // Save updated analysis.json
        await saveAnalysis(projectPath, project);

        return res.json({
            success: true,
            message: "Function improved successfully.",
            historyId: history.id,
            oldCode: history.oldCode,
            newCode: history.newCode
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};