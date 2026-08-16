import express from "express";
import multer from "multer";
import path from "path";

import { uploadProject } from "../controllers/uploadController.js";
import { getProject } from "../controllers/projectController.js";
import { review } from "../controllers/reviewController.js";
import { downloadProject } from "../controllers/downloadController.js";
import { improve } from "../controllers/improveController.js";
import { getMessages } from "../controllers/messageController.js";
import { orgg } from "../controllers/organizeController.js";


const router = express.Router();

const upload = multer({
    dest: path.join(process.cwd(), "uploads")
});


router.get("/health", (req, res) => {res.status(200).json({success: true,message: "Dendra Backend Running"});
});

router.post("/upload",upload.single("project"),uploadProject);

router.get("/project/:projectId",getProject);

router.post("/review-function",review);

router.get("/download/:projectId",downloadProject);

router.post("/improve-function",improve);

router.get("/messages/:projectId",getMessages);

router.post("/alighn",orgg);

export default router;