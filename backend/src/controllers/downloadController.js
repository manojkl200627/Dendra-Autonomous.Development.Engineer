import path from "path";
import fs from "fs-extra";
import { zipProject } from "../utils/zipProject.js";

export const downloadProject = async (req, res) => {

    try {

        const { projectId } = req.params;

        if (!projectId) {
            return res.status(400).json({
                success: false,
                message: "projectId is required"
            });
        }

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
            `${projectId}-organized.zip`
        );

        if (await fs.pathExists(zipPath)) {
            await fs.remove(zipPath);
        }

        await zipProject(
            projectPath,
            zipPath
        );

        if (!(await fs.pathExists(zipPath))) {

            return res.status(500).json({
                success: false,
                message: "Failed to create project ZIP."
            });

        }

        return res.download(
            zipPath,
            `${projectId}-organized.zip`,
            async (err) => {

                if (await fs.pathExists(zipPath)) {
                    await fs.remove(zipPath);
                }

                if (err) {
                    console.error(
                        "DOWNLOAD ERROR:",
                        err
                    );
                }

            }
        );

    } catch (err) {

        console.error(
            "DOWNLOAD PROJECT ERROR:",
            err
        );

        return res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};