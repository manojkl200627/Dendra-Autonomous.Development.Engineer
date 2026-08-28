import jwt from "jsonwebtoken";
import "./env.js"
export const CreateToke = (t)=>{

   return  jwt.sign(t,process.env.JWT_SECRET)

} 