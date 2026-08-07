// import fs from "fs-extra";
// import path from "path";
// import { v4 as uuid } from "uuid";
// import { extractZip } from "../utils/extractZip.js";

// export const uploadProjectService = async (file) => {

//     const projectId = uuid();

//     const extractPath = path.join(
//     process.cwd(),
//     "workspace",
//     projectId
// );

//     await fs.ensureDir(extractPath);
// console.log("before")
//     await extractZip(file.path, extractPath);
// console.log("after")
//     await fs.remove(file.path);

//     return {
//         success: true,
//         projectId,
//         message: "Project uploaded successfully"
//     };

// };


import fs from "fs-extra";
import path from "path";
import { v4 as uuid } from "uuid";
import { extractZip } from "../utils/extractZip.js";

export const uploadProjectService = async (file) => {

    const projectId = uuid();

    const workspaceRoot = path.join(process.cwd(), "workspace");

    if (!(await fs.pathExists(workspaceRoot))) {
        throw new Error("Workspace folder not found. Please create it manually.");
    }

    const extractPath = path.join(workspaceRoot, projectId);

    // Create only the project folder
    await fs.mkdir(extractPath);

    console.log("before");

    await extractZip(file.path, extractPath);

    console.log("after");

    await fs.remove(file.path);

    return {
        success: true,
        projectId,
        message: "Project uploaded successfully"
    };
};