import fs from 'fs';
import path from 'path';
import { organizeFun } from '../services/accessTheCodeOfTheFile.js';
import { adfgh } from '../ai/gemini.js';


export const orgg = async (req , res)=>{
    try {
        const {projectId} = req.body;
        const API_KEY_TRUE = process.env.API_KEY_TRUE
        const projectPath = path.join(
            process.cwd(),"workspace",projectId,"analysis",'analysis.json'
            
        );


        const rawData = fs.readFileSync(projectPath, 'utf-8');
        const analysis = JSON.parse(rawData);
        const allFilesExisting = analysis.files;
        const sourceFiles = analysis.sourceFiles;
        
// console.log(sourceFiles)
        const aiAnalysisDir = path.join(
            process.cwd(),
            "workspace",
            projectId,
            "analyze-ai"
        );
        if (!fs.existsSync(aiAnalysisDir)) {
            fs.mkdirSync(aiAnalysisDir, { recursive: true });
        }
        const aiResults = [];
        for(let i=0;i<sourceFiles.length;i++){
            // console.log(sourceFiles[i])
            console.log("doing thing ready....")
            // const value = sourceFiles[i];
            const sourceFilePath = sourceFiles[i].path;
            const resAi = await organizeFun({
  sourceFile: sourceFiles[i],
  allFilesExisting: allFilesExisting
});

 let parsedResult = resAi;
    if (typeof resAi === "string") {
        try {
            parsedResult = JSON.parse(resAi);
        } catch (e) {
            console.error("Failed to parse AI output as JSON", e);
        }
    }

            aiResults.push({
                index: i,
                sourceFile: sourceFiles[i],
                result: parsedResult
            });
    
        }
        const aiAnalysisPath = path.join(
            aiAnalysisDir,
            "analyze-ai.json"
        );

        fs.writeFileSync(
            aiAnalysisPath,
            JSON.stringify(aiResults, null, 2),
            "utf-8"
        );

        console.log(aiResults)
        adfgh()
        return res.json({
            success: true,
            message: "AI analysis completed",
            totalFiles: sourceFiles.length,
            results: aiResults
        });

    } catch (error) {
        console.log(error)
    }
}



