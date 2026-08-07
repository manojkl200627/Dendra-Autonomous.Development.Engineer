export const buildAnalysisPrompt = (functions) => {

    const functionList = functions.map((func, index) => {

        return `
==================================================
Function ID: ${index + 1}

Function Name:
${func.name}

File:
${func.file}

Type:
${func.type}

Source Code:
${func.source}
`;

    }).join("\n");

    return `
You are a Senior Software Engineer and Code Reviewer.

Analyze ALL the functions below.

IMPORTANT RULES:

1. DO NOT rewrite any function.
2. DO NOT modify any code.
3. Only decide whether each function needs improvement.
4. Ignore formatting-only improvements.
5. Recommend improvements only if they meaningfully improve:
   - Performance
   - Readability
   - Maintainability
   - Security
   - Best Practices
   - Error Handling
   - Code Duplication

Return ONLY valid JSON.

Response format:

[
    {
        "id":1,
        "name":"login",
        "improve":true,
        "severity":"HIGH",
        "reason":"Duplicate validation logic.",
        "category":"Maintainability"
    }
]

Analyze every function below.

${functionList}
`;
};