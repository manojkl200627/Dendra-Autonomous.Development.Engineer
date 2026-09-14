import fs from "fs-extra";
import path from "path";
import {
    IGNORE_FOLDERS,
    IGNORE_FILES
} from "../config/analysis.js";

export const scanProject = async (rootPath) => {

    const result = {
        tree: null,
        stats: {
            files: 0,
            folders: 0
        },
        extensions: {},
        files: []
    };

    async function scan(currentPath) {

        const stat = await fs.stat(currentPath);

        const relativePath = path.relative(rootPath, currentPath);

        const node = {
            name: path.basename(currentPath),
            path: relativePath || "/",
            type: stat.isDirectory() ? "folder" : "file"
        };

        if (stat.isDirectory()) {

            result.stats.folders++;

            node.children = [];

            const items = (await fs.readdir(currentPath)).filter(item => {

    if (IGNORE_FOLDERS.includes(item)) {
        return false;
    }

    if (IGNORE_FILES.includes(item)) {
        return false;
    }

    return true;

});

for (const item of items) {

    const childPath = path.join(currentPath, item);

    node.children.push(await scan(childPath));

}

        } else {

            result.stats.files++;

            const extension = path.extname(currentPath);

            node.extension = extension;

            result.files.push({
                name: node.name,
                path: node.path,
                extension
            });

            result.extensions[extension] =
                (result.extensions[extension] || 0) + 1;
        }

        return node;
    }

    result.tree = await scan(rootPath);

    return result;
};