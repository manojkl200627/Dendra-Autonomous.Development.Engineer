import fs from "fs";
import fsPromises from "fs/promises";
import path from "path";
import { getIO } from '../utils/SocketConnect.js'
import { scanProject20 } from '../parser/ExtractTheTree2_0.js'

export const GetFileinfos = async (req,res) =>{
    const iio = getIO()
    const {ProjectId} = req.body
    const Projectpath = path.join(process.cwd(),"workspace",ProjectId,"analysis","analysis.json")
    const rawData = fs.readFileSync(Projectpath, 'utf-8');
    const analysis = JSON.parse(rawData);
    const noOfFileAndFolder = analysis.stats
    const FileSource = analysis.sourceFiles
    const functionSource = analysis.functions
    const functionReviewsIssue = analysis.reviews
 
    iio.emit("issue-re-Listed",{
        value : functionReviewsIssue
    })

    
    res.json({success:true,noOfFileAndFolder:noOfFileAndFolder,FileSource:FileSource,functionSource:functionSource,functionReviewsIssue:functionReviewsIssue})

}

export const GetInfoOfOrganizingChat = (req,res) =>{
    const {ProjectId} = req.body
    const Projectpath = path.join(process.cwd(),"workspace",ProjectId,"analyze-ai","analyze-ai.json")
    const rawData = fs.readFileSync(Projectpath, 'utf-8');
    const analysis = JSON.parse(rawData);
    res.json({success : true , datata : analysis})
}



export const GetTreeDatasTack = async (req, res) => {
    try {

        const { projectId } = req.body;

        
        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        
        const resp = await scanProject20(projectPath);

        
        const analysisPath = path.join(
            projectPath,
            "analysis"
        );

        
         await fsPromises.mkdir(analysisPath, {
            recursive: true
        });

       
        const file = path.join(
            analysisPath,
            "Tree-analysis.json"
        );

        
        await fsPromises.writeFile(
            file,
            JSON.stringify(resp, null, 2),
            "utf-8"
        );

        return res.status(200).json({
            success: true,
            message: "Tree analysis saved successfully",
            data: resp
        });

    } catch (error) {

        console.error(
            "GetTreeDatasTack ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to create tree analysis",
            error: error.message
        });
    }
};