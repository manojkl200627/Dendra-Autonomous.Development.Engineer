import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";
import { analyzeProjectInBatches } from "../ai/analyzeProjectInBatches.js";
import { saveAnalysis } from "../services/cacheAnalysisService.js";
import { getIO } from "../utils/SocketConnect.js";
export const review = async (req, res) => {
    const io = getIO()
    try {
        io.emit("reviewCon",{
            value:3
        })
        const { projectId } = req.body;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );
        io.emit("reviewCon",{
            value:30
        })
        const project = await analyzeProject(projectPath);
        io.emit("reviewCon",{
            value:50
        })
        const analysis = await analyzeProjectInBatches(
            project.functions
        );
        io.emit("reviewCon",{
            value:75
        })
        // Connect review IDs with the real function IDs
        const reviewAnalysis = analysis.map((item, index) => ({
            ...item,
            functionId: project.functions[index].id
        }));
        io.emit("reviewCon",{
            value:80
        })
        project.reviews = reviewAnalysis;
io.emit("reviewCon",{
            value:90
        })
        await saveAnalysis(
            projectPath,
            project
        );
io.emit("reviewCon",{
            value:100
        })
        return res.json({
            success: true,
            totalFunctions: project.functions.length,
            analysis: reviewAnalysis
        });


    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};