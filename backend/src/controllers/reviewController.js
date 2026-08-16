import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";
import { analyzeProjectInBatches } from "../ai/analyzeProjectInBatches.js";
import { saveAnalysis } from "../services/cacheAnalysisService.js";

export const review = async (req, res) => {
    try {

        const { projectId } = req.body;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        const project = await analyzeProject(projectPath);

        const analysis = await analyzeProjectInBatches(
            project.functions
        );

        // Connect review IDs with the real function IDs
        const reviewAnalysis = analysis.map((item, index) => ({
            ...item,
            functionId: project.functions[index].id
        }));

        project.reviews = reviewAnalysis;

        await saveAnalysis(
            projectPath,
            project
        );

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