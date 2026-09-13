import path from 'path'
import fs from "fs"
import { getIO } from '../utils/SocketConnect.js'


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