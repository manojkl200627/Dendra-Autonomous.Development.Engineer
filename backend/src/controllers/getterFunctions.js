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
        return res.json({success:false,message:"yet to be upload or extract"})
    }

            if(analysis1 && analysis2){
                return res.json({success:true,analysis1:true,analysis2:true,message:"True for both"})
            }else if(analysis1 && !analysis2){
                return res.json({success:true,analysis1:true,analysis2:false,message:"!True for both"})
            }else{
                return res.json({success:false,message:"yet to be upload or extract"})
            }



}



// import path from "path";
// import fs from "fs";

// export const getAnalysis = async (req, res) => {
//     try {
//         const { projectId } = req.body;

//         if (!projectId) {
//             return res.json({
//                 success: false,
//                 message: "select the project id"
//             });
//         }

//         const projectPath = path.join(
//             process.cwd(),
//             "workspace",
//             projectId
//         );

//         const analysisPath = path.join(
//             projectPath,
//             "analysis"
//         );

//         const analysisPathOrg = path.join(
//             projectPath,
//             "analyze-ai"
//         );

//         console.log("========== GET ANALYSIS ==========");
//         console.log("cwd:", process.cwd());
//         console.log("projectId:", projectId);
//         console.log("projectPath:", projectPath);
//         console.log("project exists:", fs.existsSync(projectPath));
//         console.log("analysis path:", analysisPath);
//         console.log("analysis exists:", fs.existsSync(analysisPath));
//         console.log("analyze-ai path:", analysisPathOrg);
//         console.log("analyze-ai exists:", fs.existsSync(analysisPathOrg));
//         console.log("==================================");

//         if (!fs.existsSync(projectPath)) {
//             return res.json({
//                 success: false,
//                 message: "yet to be upload or extract"
//             });
//         }

//         const analysis1 = fs.existsSync(analysisPath);
//         const analysis2 = fs.existsSync(analysisPathOrg);

//         return res.json({
//             success: true,
//             analysis1,
//             analysis2,
//             message: "Analysis status fetched"
//         });

//     } catch (error) {
//         console.error("getAnalysis error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Error checking analysis",
//             error: error.message
//         });
//     }
// };