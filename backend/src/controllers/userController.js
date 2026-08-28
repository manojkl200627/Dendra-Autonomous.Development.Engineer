import userModel from "../patterns/userSchema.js";
import { CreateToke } from "../config/CreateToken.js";
export const newUser = async (req,res)=>{
    try {
        const {name,email} = req.body
    const new_user =  new userModel({
        name:name,
        email:email
    })

    const save_user = await new_user.save()
    const token =  CreateToke({
        id: save_user._id,
        email: save_user.email,
    })
    res.json({success:true,userInfo:save_user,token:token})
    } catch (error) {
        console.log(error)
    }
    
}

export const addProjectID = async (req,res)=>{
    try {
        
        const {projectID,userId} = req.body
        const user = await userModel.findById(userId);
        if(!user) res.json({success:"no user"})
        const new_projectID = user.projectID.push(projectID)
        await user.save();
        res.json({success:true,info:"new projectID added"})
    } catch (error) {
        console.log(error)
    }
}

