import express from "express"
import multer from "multer"
import path from "path"
import { uploadProject } from "../controllers/uploadController.js"
const appRoute = express.Router()


const uploads = path.join(process.cwd(), "uploads");

const upload = multer({
    dest: uploads

});

appRoute.post("/upload",upload.single("project"),uploadProject)

export default appRoute;