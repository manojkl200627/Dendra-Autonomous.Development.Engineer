import { scanProject } from "../parser/scanner.js";
import { detectStack } from "../parser/stackDetector.js";
import { validateRules } from "../parser/ruleValidator.js";
import { readSourceFiles } from "../parser/fileReader.js";
import { parseProject } from "../parser/projectParser.js";
import { extractFunctions } from "../parser/functionExtractor.js";
import { extractImports } from "../parser/importExtractor.js";
import { extractExports } from "../parser/exportExtractor.js";
import { extractHooks } from "../parser/hookExtractor.js";
import { extractApiCalls } from "../parser/ApiExtractor.js";
import { extractDatabaseCalls } from "../parser/databaseExtractor.js";

import { analyzeComplexity } from "../analysis/ast/complexityAnalyzer.js";
import { buildFunctionObjects } from "../analysis/ast/functionAnalyzer.js";

import { architectureAnalyzer } from "../analysis/architecture/architectureAnalyzer.js";
import { buildDependencyGraph } from "../analysis/dependency/dependencyGraph.js";
import { scanSecurity } from "../analysis/security/securityScanner.js";
import { detectDuplicates } from "../analysis/duplicate/duplicateDetector.js";
import { buildCallGraph } from "../callgraph/callGraph.js";
import { calculateHealth } from "../analysis/projectHealth.js";

import { saveAnalysis } from "./cacheAnalysisService.js";
















// export const analyzeProject = async (projectPath) => {

//     const project = await scanProject(projectPath);

//     project.stack = await detectStack(
//         projectPath,
//         project.files
//     );

//     project.rules = validateRules(
//         project.tree,
//         project.stack
//     );

//     project.sourceFiles = await readSourceFiles(
//         projectPath,
//         project.files
//     );

//     const parsedFiles = parseProject(
//         project.sourceFiles
//     );

//     project.dependencyGraph = buildDependencyGraph(parsedFiles);

//     project.functions = extractFunctions(parsedFiles);

//     project.imports = extractImports(parsedFiles);

//     project.exports = extractExports(parsedFiles);

//     project.hooks = extractHooks(parsedFiles);

//     project.apiCalls = extractApiCalls(parsedFiles);

//     project.databaseCalls = extractDatabaseCalls(parsedFiles);

//     project.complexity = analyzeComplexity(parsedFiles);

//     project.functions = buildFunctionObjects(
//         project.functions,
//         project.complexity,
//         project.imports,
//         project.exports,
//         project.hooks,
//         project.apiCalls,
//         project.databaseCalls,
//         project.sourceFiles
//     );

//     project.duplicates = detectDuplicates(
//         project.functions
//     );

//     project.architecture = architectureAnalyzer(
//         project
//     );

//     project.security = scanSecurity(
//         project
//     );

//     project.callGraph = buildCallGraph(
//         parsedFiles
//     );

//     project.health = calculateHealth(
//         project
//     );

//     await saveAnalysis(
//         projectPath,
//         project
//     );
// console.log(project.functions[0])





//     return project;
// };



















export const analyzeProject = async (projectPath) => {

    console.time("TOTAL ANALYSIS");

    console.log("1. scanProject START");
    const project = await scanProject(projectPath);
    console.log("1. scanProject DONE");

    console.log("2. detectStack START");
    project.stack = await detectStack(
        projectPath,
        project.files
    );
    console.log("2. detectStack DONE");

    console.log("3. validateRules START");
    project.rules = validateRules(
        project.tree,
        project.stack
    );
    console.log("3. validateRules DONE");

    console.log("4. readSourceFiles START");
    project.sourceFiles = await readSourceFiles(
        projectPath,
        project.files
    );
    console.log("4. readSourceFiles DONE");

    console.log("5. parseProject START");
    const parsedFiles = parseProject(project.sourceFiles);
    console.log("5. parseProject DONE");

    console.log("6. buildDependencyGraph START");
    project.dependencyGraph = buildDependencyGraph(parsedFiles);
    console.log("6. buildDependencyGraph DONE");

    console.log("7. extractFunctions START");
    project.functions = extractFunctions(parsedFiles);
    console.log("7. extractFunctions DONE");

    console.log("8. extractImports START");
    project.imports = extractImports(parsedFiles);
    console.log("8. extractImports DONE");

    console.log("9. extractExports START");
    project.exports = extractExports(parsedFiles);
    console.log("9. extractExports DONE");

    console.log("10. extractHooks START");
    project.hooks = extractHooks(parsedFiles);
    console.log("10. extractHooks DONE");

    console.log("11. extractApiCalls START");
    project.apiCalls = extractApiCalls(parsedFiles);
    console.log("11. extractApiCalls DONE");

    console.log("12. extractDatabaseCalls START");
    project.databaseCalls = extractDatabaseCalls(parsedFiles);
    console.log("12. extractDatabaseCalls DONE");

    console.log("13. analyzeComplexity START");
    project.complexity = analyzeComplexity(parsedFiles);
    console.log("13. analyzeComplexity DONE");

    console.log("14. buildFunctionObjects START");
    project.functions = buildFunctionObjects(
        project.functions,
        project.complexity,
        project.imports,
        project.exports,
        project.hooks,
        project.apiCalls,
        project.databaseCalls,
        project.sourceFiles
    );
    console.log("14. buildFunctionObjects DONE");

    // console.log("15. detectDuplicates START");
    // project.duplicates = detectDuplicates(project.functions);
    // console.log("15. detectDuplicates DONE");

    console.log("16. architectureAnalyzer START");
    project.architecture = architectureAnalyzer(project);
    console.log("16. architectureAnalyzer DONE");

    console.log("17. scanSecurity START");
    project.security = scanSecurity(project);
    console.log("17. scanSecurity DONE");

    console.log("18. buildCallGraph START");
    project.callGraph = buildCallGraph(parsedFiles);
    console.log("18. buildCallGraph DONE");

    console.log("19. calculateHealth START");
    project.health = calculateHealth(project);
    console.log("19. calculateHealth DONE");

    console.log("20. saveAnalysis START");
    await saveAnalysis(projectPath, project);
    console.log("20. saveAnalysis DONE");

    console.timeEnd("TOTAL ANALYSIS");

    return project;
};