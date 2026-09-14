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


import { getIO } from "../utils/SocketConnect.js";




export const analyzeProject = async (projectPath) => {

    const io = getIO()
    console.time("TOTAL ANALYSIS");
    io.emit("extract-tree",{
        value:2
    })
    console.log("1. scanProject START");
    
    const project = await scanProject(projectPath);

    console.log("1. scanProject DONE");
    io.emit("extract-tree",{
        value:8
    })
    console.log("2. detectStack START");
    project.stack = await detectStack(
        projectPath,
        project.files
    );
    console.log("2. detectStack DONE");
io.emit("extract-tree",{
        value:13
    })
    console.log("3. validateRules START");
    project.rules = validateRules(
        project.tree,
        project.stack
    );
    console.log("3. validateRules DONE");
io.emit("extract-tree",{
        value:20
    })
    console.log("4. readSourceFiles START");
    project.sourceFiles = await readSourceFiles(
        projectPath,
        project.files
    );
    console.log("4. readSourceFiles DONE");
io.emit("extract-tree",{
        value:24
    })
    console.log("5. parseProject START");
    const parsedFiles = parseProject(project.sourceFiles);
    console.log("5. parseProject DONE");
io.emit("extract-tree",{
        value:28
    })
    console.log("6. buildDependencyGraph START");
    project.dependencyGraph = buildDependencyGraph(parsedFiles);
    console.log("6. buildDependencyGraph DONE");
io.emit("extract-tree",{
        value:30
    })
    console.log("7. extractFunctions START");
    project.functions = extractFunctions(parsedFiles);
    console.log("7. extractFunctions DONE");
io.emit("extract-tree",{
        value:35
    })
    console.log("8. extractImports START");
    project.imports = extractImports(parsedFiles);
    console.log("8. extractImports DONE");
io.emit("extract-tree",{
        value:40
    })
    console.log("9. extractExports START");
    project.exports = extractExports(parsedFiles);
    console.log("9. extractExports DONE");
io.emit("extract-tree",{
        value:45
    })
    console.log("10. extractHooks START");
    project.hooks = extractHooks(parsedFiles);
    console.log("10. extractHooks DONE");
io.emit("extract-tree",{
        value:45
    })
    console.log("11. extractApiCalls START");
    project.apiCalls = extractApiCalls(parsedFiles);
    console.log("11. extractApiCalls DONE");
io.emit("extract-tree",{
        value:51
    })
    console.log("12. extractDatabaseCalls START");
    project.databaseCalls = extractDatabaseCalls(parsedFiles);
    console.log("12. extractDatabaseCalls DONE");
io.emit("extract-tree",{
        value:55
    })
    console.log("13. analyzeComplexity START");
    project.complexity = analyzeComplexity(parsedFiles);
    console.log("13. analyzeComplexity DONE");
io.emit("extract-tree",{
        value:59
    })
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
io.emit("extract-tree",{
        value:62
    })
    // console.log("15. detectDuplicates START");
    // project.duplicates = detectDuplicates(project.functions);
    // console.log("15. detectDuplicates DONE");

    console.log("16. architectureAnalyzer START");
    project.architecture = architectureAnalyzer(project);
    console.log("16. architectureAnalyzer DONE");
io.emit("extract-tree",{
        value:70
    })
    console.log("17. scanSecurity START");
    project.security = scanSecurity(project);
    console.log("17. scanSecurity DONE");
io.emit("extract-tree",{
        value:80
    })
    console.log("18. buildCallGraph START");
    project.callGraph = buildCallGraph(parsedFiles);
    console.log("18. buildCallGraph DONE");
io.emit("extract-tree",{
        value:90
    })
    console.log("19. calculateHealth START");
    project.health = calculateHealth(project);
    console.log("19. calculateHealth DONE");
io.emit("extract-tree",{
        value:98
    })
    console.log("20. saveAnalysis START");
    await saveAnalysis(projectPath, project);
    console.log("20. saveAnalysis DONE");
io.emit("extract-tree",{
        value:100
    })
    console.timeEnd("TOTAL ANALYSIS");

    return project;
};