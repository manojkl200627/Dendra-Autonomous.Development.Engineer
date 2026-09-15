// import path from "path";
// import { analyzeProject } from "../services/analyzeProjectService.js";
// import { analyzeProjectInBatches } from "../ai/analyzeProjectInBatches.js";
// import { saveAnalysis } from "../services/cacheAnalysisService.js";
// import { getIO } from "../utils/SocketConnect.js";
// export const review = async (req, res) => {
//     const io = getIO()
//     try {
//         io.emit("reviewCon",{
//             value:3
//         })
//         const { projectId } = req.body;

//         const projectPath = path.join(
//             process.cwd(),
//             "workspace",
//             projectId
//         );
//         io.emit("reviewCon",{
//             value:30
//         })
//         const project = await analyzeProject(projectPath);
//         io.emit("reviewCon",{
//             value:50
//         })
//         const analysis = await analyzeProjectInBatches(
//             project.functions
//         );
//         io.emit("reviewCon",{
//             value:75
//         })
//         // Connect review IDs with the real function IDs
//         const reviewAnalysis = analysis.map((item, index) => ({
//             ...item,
//             functionId: project.functions[index].id
//         }));
//         io.emit("reviewCon",{
//             value:80
//         })
//         project.reviews = reviewAnalysis;
// io.emit("reviewCon",{
//             value:90
//         })
//         await saveAnalysis(
//             projectPath,
//             project
//         );
// io.emit("reviewCon",{
//             value:100
//         })
//         return res.json({
//             success: true,
//             totalFunctions: project.functions.length,
//             analysis: reviewAnalysis
//         });


//     } catch (err) {

//         return res.status(500).json({
//             success: false,
//             message: err.message
//         });

//     }
// };








import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";
import { analyzeProjectInBatches } from "../ai/analyzeProjectInBatches.js";
import { saveAnalysis } from "../services/cacheAnalysisService.js";
import { getIO } from "../utils/SocketConnect.js";

export const review = async (req, res) => {

    const io = getIO();

    try {

        console.log("========== REVIEW START ==========");

        io.emit("reviewCon", {
            value: 3
        });

        const { projectId } = req.body;

        console.log("PROJECT ID:", projectId);

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        console.log("PROJECT PATH:", projectPath);

        io.emit("reviewCon", {
            value: 30
        });

        console.log("START analyzeProject");

        const project = await analyzeProject(projectPath);

        console.log(
            "analyzeProject DONE:",
            project.functions?.length,
            "functions"
        );

        io.emit("reviewCon", {
            value: 50
        });

        console.log("START AI ANALYSIS");

        const analysis = await analyzeProjectInBatches(
            project.functions
        );

        console.log(
            "AI ANALYSIS DONE:",
            analysis?.length,
            "results"
        );

        io.emit("reviewCon", {
            value: 75
        });

        const reviewAnalysis = analysis.map((item, index) => ({
            ...item,
            functionId: project.functions[index].id
        }));

        io.emit("reviewCon", {
            value: 80
        });

        project.reviews = reviewAnalysis;

        io.emit("reviewCon", {
            value: 90
        });

        console.log("START SAVE");

        await saveAnalysis(
            projectPath,
            project
        );

        console.log("SAVE DONE");

        io.emit("reviewCon", {
            value: 100
        });

        console.log("========== REVIEW COMPLETE ==========");

        return res.json({
            success: true,
            totalFunctions: project.functions.length,
            analysis: reviewAnalysis
        });

    } catch (err) {

        console.error("========== REVIEW FAILED ==========");
        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};