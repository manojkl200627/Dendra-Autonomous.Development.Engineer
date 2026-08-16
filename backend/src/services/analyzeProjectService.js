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
















export const analyzeProject = async (projectPath) => {

    const project = await scanProject(projectPath);

    project.stack = await detectStack(
        projectPath,
        project.files
    );

    project.rules = validateRules(
        project.tree,
        project.stack
    );

    project.sourceFiles = await readSourceFiles(
        projectPath,
        project.files
    );

    const parsedFiles = parseProject(
        project.sourceFiles
    );

    project.dependencyGraph = buildDependencyGraph(parsedFiles);

    project.functions = extractFunctions(parsedFiles);

    project.imports = extractImports(parsedFiles);

    project.exports = extractExports(parsedFiles);

    project.hooks = extractHooks(parsedFiles);

    project.apiCalls = extractApiCalls(parsedFiles);

    project.databaseCalls = extractDatabaseCalls(parsedFiles);

    project.complexity = analyzeComplexity(parsedFiles);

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

    project.duplicates = detectDuplicates(
        project.functions
    );

    project.architecture = architectureAnalyzer(
        project
    );

    project.security = scanSecurity(
        project
    );

    project.callGraph = buildCallGraph(
        parsedFiles
    );

    project.health = calculateHealth(
        project
    );

    await saveAnalysis(
        projectPath,
        project
    );
console.log(project.functions[0])





    return project;
};