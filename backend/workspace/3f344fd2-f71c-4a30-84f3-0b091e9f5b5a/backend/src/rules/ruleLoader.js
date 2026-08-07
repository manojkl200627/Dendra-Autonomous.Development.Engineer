import { expressRules } from "./expressRules.js";

export const loadRules = (stack) => {

    if (!stack) {
        return expressRules;
    }

    if (stack.backend?.includes("Express")) {
        return expressRules;
    }

    // Default rules
    return expressRules;
};