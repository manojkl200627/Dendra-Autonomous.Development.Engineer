import fs from "fs-extra";
import path from "path";

export const saveAnalysis = async (projectPath, analysis) => {

    const analysisFolder = path.join(
        projectPath,
        "analysis"
    );

    await fs.ensureDir(analysisFolder);

    await fs.writeJson(
        path.join(analysisFolder, "analysis.json"),
        analysis,
        { spaces: 2 }
    );

};

export const loadAnalysis = async (projectPath) => {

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