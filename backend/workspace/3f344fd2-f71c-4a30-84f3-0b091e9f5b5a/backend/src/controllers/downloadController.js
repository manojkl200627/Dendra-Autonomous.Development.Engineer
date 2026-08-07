import path from "path";
import fs from "fs-extra";
import { zipProject } from "../utils/zipProject.js";

export const downloadProject = async (req, res) => {

    try {

        const { projectId } = req.params;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        if (!(await fs.pathExists(projectPath))) {

            return res.status(404).json({
                success: false,
                message: "Project not found."
            });

        }

        const zipPath = path.join(
            process.cwd(),
            "workspace",
            `${projectId}.zip`
        );

        await zipProject(
            projectPath,
            zipPath
        );

        return res.download(zipPath);

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};