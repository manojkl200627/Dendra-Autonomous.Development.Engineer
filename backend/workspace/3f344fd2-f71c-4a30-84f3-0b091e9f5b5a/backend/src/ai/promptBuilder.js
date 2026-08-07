export const buildPrompt = (func) => {
    return `
You are a Senior JavaScript Software Engineer.

Analyze ONLY this JavaScript function.

Return ONLY valid JSON.

{
  "summary":"",
  "issues":[],
  "timeComplexity":"",
  "spaceComplexity":"",
  "bestPractices":[],
  "security":[],
  "performance":[],
  "refactoredCode":""
}

Function Name:
${func.name}

Source Code:
${func.source}
`;
};