import { newUser,addProjectID } from "../controllers/userController.js";
import express from "express";


const router3 = express.Router();

router3.post("/newUser",newUser)
router3.post("/newProjectID",addProjectID)

export default router3