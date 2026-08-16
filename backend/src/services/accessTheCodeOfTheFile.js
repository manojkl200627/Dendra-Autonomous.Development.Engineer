import fs from 'fs';
import path from 'path';
import { askGemini } from '../ai/aiService.js';
import axios from "axios"


const stripFences = (text) => {
  return String(text || "")
    .trim()
    .replace(/^```[a-zA-Z]*\s*/, "")
    .replace(/```\s*$/, "")
    .trim();
};


export const organizeFun = async ({sourceFile , allFilesExisting})=>{



const pp = `You are a Senior Software Engineer reviewing a Node.js/Express project's file organization.
 
Project information:
- All files currently in the project:
${allFilesExisting}
 
- destination of file:
${sourceFile.path}

- Full source code of the file being reviewed:
---
${sourceFile.content}
---
 
Task:
Determine whether this file mixes multiple responsibilities that should live
in separate files/directories (for example: route definitions, database
connection setup, or Mongoose models that are not the file's core purpose),
and whether it is located in the correct directory given the rest of the
project's structure listed above.
 
If the file is already in the correct location and no code changes are required, return exactly:
 
{
  "success": false
}
 
If any change is required, return a JSON object with:
 
{
  "success": true,
  "changes": [
    {
      "action": "move | create | modify",
      "sourceFile": "current/path/to/file",
      "directory": "directory/where/the/file/should/be",
      "fileName": "file name",
      "newCode": "complete code for the newly created or moved file",
      "updatedOriginalCode": "complete updated code for the original file, or null if the original file does not need modification"
    }
  ]
}
 
Rules:
1. Only recommend a change if it is actually necessary.
2. Do not assume that every file must be inside a server, backend, or any specific folder.
3. Base your decision on the actual code shown above and the file list, not just the file name.
4. The destination directory can be any appropriate directory inside the project.
5. If a file should be moved, provide the exact destination directory and file name.
6. If a new file needs to be created, provide its complete code.
7. If the original file needs modification because code was moved out of it, provide its complete updated code.
8. Never return partial code.
9. Do not delete functionality.
10. Preserve existing functionality unless a structural correction requires a change.
11. Do not create unnecessary files or folders.
12. Return ONLY valid JSON. Do not include Markdown, explanations, comments, or code fences.
13. If multiple changes are required, include all changes inside the changes array.
14. Use project-relative paths, not absolute paths.
15. If no change is required, return exactly: {"success":false}

`
console.log("from organize fun"+sourceFile.content)
console.log(allFilesExisting)
    try {

      const res = await askGemini(pp)
      console.log(res);
      const rrr = stripFences(res)
      return res;
      
    } catch (error) {
      console.log(error)
    }
}