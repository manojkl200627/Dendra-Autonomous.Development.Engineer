// import path from "path";
// import { scanProject } from "../parser/scanner.js";
// import { detectStack } from "../parser/stackDetector.js";
// import { validateRules } from "../parser/ruleValidator.js";


// export const getProject = async (req, res) => {

//     try {

//         const projectPath = path.join(
//             process.cwd(),
//             "workspace",
//             req.params.projectId
//         );

//         const project = await scanProject(projectPath);


        

// project.stack = await detectStack(
//     projectPath,
//     project.files
// );
// project.rules = validateRules(
//     project.tree
// );
// const parsedFiles = parseProject(project.sourceFiles);

// project.functions = extractFunctions(parsedFiles);

//         return res.status(200).json({
//             success: true,
//             projectId: req.params.projectId,
//             data: project
//         });

//     } catch (err) {

//         return res.status(500).json({
//             success: false,
//             message: err.message
//         });

//     }

// };


// import path from "path";

// import { scanProject } from "../parser/scanner.js";
// import { detectStack } from "../parser/stackDetector.js";
// import { validateRules } from "../parser/ruleValidator.js";
// import { readSourceFiles } from "../parser/fileReader.js";
// import { parseProject } from "../parser/projectParser.js";
// import { extractFunctions } from "../parser/functionExtractor.js";
// import { extractImports } from "../parser/importExtractor.js";
// import { extractExports } from "../parser/exportExtractor.js";
// import { extractHooks } from "../parser/hookExtractor.js";
// import { extractApiCalls } from "../parser/ApiExtractor.js";
// import { extractDatabaseCalls } from "../parser/databaseExtractor.js";

// export const getProject = async (req, res) => {

//     try {

//         const projectPath = path.join(
//             process.cwd(),
//             "workspace",
//             req.params.projectId
//         );

//         // Scan Project
//         const project = await scanProject(projectPath);

//         // Detect Tech Stack
//         project.stack = await detectStack(
//             projectPath,
//             project.files
//         );

//         // Validate Folder Rules
//         project.rules = validateRules(
//             project.tree
//         );

//         // Read Source Files
//         project.sourceFiles = await readSourceFiles(
//             projectPath,
//             project.files
//         );

//         // Parse AST
//         const parsedFiles = parseProject(
//             project.sourceFiles
//         );

//         // Extract Functions
//         project.functions = extractFunctions(
//             parsedFiles
//         );
//         project.imports = extractImports(parsedFiles);
//         project.exports = extractExports(parsedFiles);
//         project.hooks = extractHooks(parsedFiles);
//         project.apiCalls = extractApiCalls(parsedFiles);
//         project.databaseCalls = extractDatabaseCalls(parsedFiles);
//         return res.status(200).json({
//             success: true,
//             projectId: req.params.projectId,
//             data: project
//         });

//     } catch (err) {

//         return res.status(500).json({
//             success: false,
//             message: err.message
//         });

//     }

// };


import path from "path";
import { analyzeProject } from "../services/analyzeProjectService.js";

export const getProject = async (req, res) => {

    try {

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            req.params.projectId
        );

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