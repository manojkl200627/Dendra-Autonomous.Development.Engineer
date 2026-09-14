import fs from "fs-extra";
import path from "path";

const IGNORE_FOLDERS = ["analysis","analyze-ai"]
const IGNORE_FILES = ["aaaaaaaaaaaaa"]

export const scanProject20 = async (rootPath) => {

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

        const relativePath = path.relative(
            rootPath,
            currentPath
        );


        const node = {
            name: path.basename(currentPath),

            path: relativePath || "/",

            type: stat.isDirectory()
                ? "folder"
                : "file"
        };


        // =========================
        // FOLDER
        // =========================

        if (stat.isDirectory()) {

            result.stats.folders++;

            node.children = [];


            const items = await fs.readdir(currentPath);


            for (const item of items) {

                // Ignore exact folder/file names
                if (
                    IGNORE_FOLDERS.includes(item) ||
                    IGNORE_FILES.includes(item)
                ) {
                    continue;
                }


                // Ignore anything containing "anana"
                if (
                    item.toLowerCase().includes("anana")
                ) {
                    continue;
                }


                const childPath = path.join(
                    currentPath,
                    item
                );


                node.children.push(
                    await scan(childPath)
                );
            }

        }


        // =========================
        // FILE
        // =========================

        else {

            result.stats.files++;


            const extension =
                path.extname(currentPath);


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


    // =========================
    // START SCANNING
    // =========================

    result.tree = await scan(rootPath);


    return result;
};