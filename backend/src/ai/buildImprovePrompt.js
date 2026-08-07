export const buildImprovePrompt = (func) => {

    return `
You are a Senior Software Engineer.

Improve ONLY the following function.

Rules:

1. Do NOT change functionality.
2. Improve readability.
3. Improve performance if possible.
4. Improve security.
5. Follow modern JavaScript best practices.
6. Keep the same function name.
7. Keep the same parameters.
8. Return ONLY the improved function.
9. Do NOT explain anything.
10. Do NOT wrap the answer inside markdown.

Function Name:
${func.name}

Source Code:

${func.source}
`;

};