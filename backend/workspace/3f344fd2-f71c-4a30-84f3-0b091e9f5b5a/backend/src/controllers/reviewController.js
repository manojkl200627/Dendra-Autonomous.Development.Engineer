import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";
import { reviewFunction } from "../ai/reviewFunction.js";
import { applyFunctionReview } from "../services/applyReviewService.js";
import { loadAnalysis } from "../services/cacheAnalysisService.js";

// Existing API
export const review = async (req, res) => {

    try {

        const { projectId, functionName } = req.body;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        const cached =
    await loadAnalysis(projectPath);

const project =
    cached ||
    await analyzeProject(projectPath);

        const func = project.functions.find(
            f => f.name === functionName
        );

        if (!func) {
            return res.status(404).json({
                success: false,
                message: "Function not found"
            });
        }

        const result = await reviewFunction(func);

        return res.json({
            success: true,
            review: result
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// NEW API
export const applyReview = async (req, res) => {

    try {

        const {
            projectId,
            file,
            start,
            end,
            newCode
        } = req.body;

        const filePath = path.join(
            process.cwd(),
            "workspace",
            projectId,
            file
        );

        await applyFunctionReview(
            filePath,
            start,
            end,
            newCode
        );

        return res.json({
            success: true,
            message: "Changes applied successfully."
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};