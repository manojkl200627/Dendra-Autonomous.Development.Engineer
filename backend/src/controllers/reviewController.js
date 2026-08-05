import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";
import { reviewFunction } from "../ai/reviewFunction.js";
import ai from "../ai/gemini.js";

export const review = async (req, res) => {

    try {

        const { projectId } = req.body;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        const project = await analyzeProject(projectPath);
        const reviews = [];

        for (const func of project.functions) {
            try {
                const review = await reviewFunction(
                    func,
                    ai
                );
             reviews.push({

                    functionName: func.name,

                    file: func.file,

                    review
                });
            } catch (err) {
                reviews.push({

                    functionName: func.name,

                    file: func.file,

                    review: {

                        error: err.message
                    }
                });
            }
        }
        project.reviews = reviews;
        return res.json({
            success: true,
            totalFunctions: reviews.length,
            reviews
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};