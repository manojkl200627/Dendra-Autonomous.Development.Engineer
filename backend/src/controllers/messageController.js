import { loadAnalysis } from "../services/loadAnalysis.js";
import path from "path";
export const getMessages = async (req, res) => {

    try {

        const { projectId } = req.params;

       const projectPath = path.join(
    process.cwd(),
    "workspace",
    projectId
);

const project = await loadAnalysis(projectPath);

        return res.json({

            success: true,

            functions: project.reviews || []

        });

    } catch (err) {

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};