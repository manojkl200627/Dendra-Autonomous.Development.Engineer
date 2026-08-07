import path from "path";
import fs from "fs-extra"
export const loadAnalysis = async (
    projectPath
) => {

    const file = path.join(
        projectPath,
        "analysis",
        "analysis.json"
    );

    if (!(await fs.pathExists(file))) {
        return null;
    }

    return await fs.readJson(file);

};