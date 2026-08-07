import fs from "fs-extra";
import path from "path";
import { SOURCE_EXTENSIONS } from "../config/analysis.js";

export const readSourceFiles = async (rootPath, files) => {

    const sourceFiles = [];

    for (const file of files) {

        if (!SOURCE_EXTENSIONS.includes(file.extension)) {
            continue;
        }

        const absolutePath = path.join(
            rootPath,
            file.path
        );

        const content = await fs.readFile(
            absolutePath,
            "utf8"
        );

        sourceFiles.push({
            ...file,
            content
        });

    }

    return sourceFiles;

};