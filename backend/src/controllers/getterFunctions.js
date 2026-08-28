import path from 'path';
import fs from 'fs';
export const getAnalysis = async (req,res)=>{
    const {projectId} = req.body
    if(!projectId) res.json({success:false,message:"select the project id"})
    const projectPath = path.join(process.cwd(), "workspace", projectId);
    const analysisPath = path.join(projectPath, "analysis");
    if(fs.existsSync(projectPath)){
       
            if(fs.existsSync(analysisPath)){
                res.json({success:true,message:"already analiezed"})
            }else{
                res.json({success:false,message:"yet to be analiezed"})
            }
    }else{
        res.json({success:false,message:"yet to be upload or extract"})
    }
}