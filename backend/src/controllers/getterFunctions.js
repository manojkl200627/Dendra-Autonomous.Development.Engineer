import path from 'path';
import fs from 'fs';
export const getAnalysis = async (req,res)=>{
    const {projectId} = req.body
    if(!projectId) res.json({success:false,message:"select the project id"})
    const projectPath = path.join(process.cwd(), "workspace", projectId);
    const analysisPath = path.join(projectPath, "analysis");
    const analysisPathOrg = path.join(projectPath, "analyze-ai");
    let analysis1 = false;
    let analysis2 = false;
    if(fs.existsSync(projectPath)){
       
            if(fs.existsSync(analysisPath)){
                analysis1 = true;
                // res.json({success:false,message:"yet to be upload or extract"})
            }
            if(fs.existsSync(analysisPathOrg)){
                analysis2 = true;
            }
    }else{
        res.json({success:false,message:"yet to be upload or extract"})
    }

            if(analysis1 && analysis2){
                res.json({success:true,analysis1:true,analysis2:true,message:"True for both"})
            }else if(analysis1 && !analysis2){
                res.json({success:true,analysis1:true,analysis2:false,message:"!True for both"})
            }else{
                res.json({success:false,message:"yet to be upload or extract"})
            }



}