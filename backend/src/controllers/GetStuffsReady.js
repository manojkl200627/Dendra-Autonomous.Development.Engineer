import path from 'path'
import fs from "fs"
export const GetFileinfos = async (req,res) =>{
    const {ProjectId} = req.body
    const Projectpath = path.join(process.cwd(),"workspace",ProjectId,"analysis","analysis.json")
    const rawData = fs.readFileSync(Projectpath, 'utf-8');
    const analysis = JSON.parse(rawData);
    const noOfFileAndFolder = analysis.stats
    const FileSource = analysis.sourceFiles
    const functionSource = analysis.functions
    const functionReviewsIssue = analysis.reviews
    res.json({success:true,noOfFileAndFolder:noOfFileAndFolder,FileSource:FileSource,functionSource:functionSource,functionReviewsIssue:functionReviewsIssue})

}