export const SECURITY_PATTERNS = [

    {
        name: "eval",
        pattern: /\beval\s*\(/g,
        severity: "critical",
        message: "Avoid using eval()."
    },

    {
        name: "new-function",
        pattern: /new\s+Function\s*\(/g,
        severity: "critical",
        message: "Avoid using Function constructor."
    },

    {
        name: "child-process",
        pattern: /child_process/g,
        severity: "high",
        message: "Using child_process can be dangerous."
    },

    {
        name: "dangerouslySetInnerHTML",
        pattern: /dangerouslySetInnerHTML/g,
        severity: "high",
        message: "Possible XSS risk."
    },

    {
        name: "hardcoded-jwt",
        pattern: /JWT_SECRET\s*=\s*['"`].+['"`]/g,
        severity: "high",
        message: "Hardcoded JWT secret."
    },

    {
        name: "hardcoded-api-key",
        pattern: /(API_KEY|SECRET_KEY)\s*=\s*['"`].+['"`]/g,
        severity: "high",
        message: "Hardcoded API key."
    }

];