// import express from "express"
// import multer from "multer"
// import path from "path"
// import { uploadProject } from "../controllers/uploadController.js"
// import { getProject } from "../controllers/projectController.js"
// import { review } from "../controllers/reviewController.js"
// import { zipProject } from "../utils/zipProject.js"
// import { applyReview } from "../controllers/reviewController.js"
// const appRoute = express.Router()


// const uploads = path.join(process.cwd(), "uploads");

// const upload = multer({
//     dest: uploads

// });

// appRoute.post("/upload",upload.single("project"),uploadProject)
// appRoute.get("/project/:projectId",getProject);
// appRoute.post("/review-function",review)
// appRoute.post("/apply-review",applyReview)
// appRoute.post("/download/:projectId",zipProject)
// export default appRoute;





import express from "express";
import multer from "multer";
import path from "path";

import { uploadProject } from "../controllers/uploadController.js";
import { getProject } from "../controllers/projectController.js";
import { review, applyReview } from "../controllers/reviewController.js";
import { downloadProject } from "../controllers/downloadController.js";

const router = express.Router();

const upload = multer({
    dest: path.join(process.cwd(), "uploads")
});

// Health Check
router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Dendra Backend Running"
    });
});

// Upload Project
router.post(
    "/upload",
    upload.single("project"),
    uploadProject
);

// Get Project Analysis
router.get(
    "/project/:projectId",
    getProject
);

// Review Function
router.post(
    "/review-function",
    review
);

// Apply AI Review
router.post(
    "/apply-review",
    applyReview
);

// Download Refactored Project
router.get(
    "/download/:projectId",
    downloadProject
);

export default router;