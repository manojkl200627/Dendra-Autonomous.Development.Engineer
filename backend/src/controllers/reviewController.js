import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";
import { analyzeFunctions } from "../ai/analyzeFunctions.js";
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

        project.reviews = analysis;

await saveAnalysis(
    projectPath,
    project
);

        return res.json({

            success: true,

            totalFunctions: project.functions.length,

            analysis

        });

    } catch (err) {

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};