import mongoose from "mongoose";

const userSchemaa = mongoose.Schema({
    "name":String,
    "email":String,
    "projectID":[String]
})

const userModel = mongoose.model("userInfo",userSchemaa)

export default userModel