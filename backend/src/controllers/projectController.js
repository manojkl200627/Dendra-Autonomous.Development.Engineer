import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";

export const getProject = async (req, res) => {

    try {

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            req.params.projectId
        );
        console.log("stated extraction tree")
        const project = await analyzeProject(
            projectPath
        );
console.log(project.stack);
        return res.status(200).json({
            success: true,
            projectId: req.params.projectId,
            data: project
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};