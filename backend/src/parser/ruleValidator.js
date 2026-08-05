import { loadRules } from "../rules/ruleLoader.js";

export const validateRules = (tree, stack) => {

    const rules = loadRules(stack);

    const result = {
        framework: stack?.backend?.[0] || "Unknown",
        requiredFolders: {},
        missingFolders: [],
        passed: true
    };

    if (!rules) {
        result.passed = false;
        return result;
    }

    const children = tree?.children || [];

    const folders = children
        .filter(item => item.type === "folder")
        .map(item => item.name);

    for (const folder of rules.requiredFolders) {

        const exists = folders.includes(folder);

        result.requiredFolders[folder] = exists;

        if (!exists) {
            result.missingFolders.push(folder);
            result.passed = false;
        }

    }

    return result;

};