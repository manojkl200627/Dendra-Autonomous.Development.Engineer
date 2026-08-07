import { uploadProjectService } from "../services/uploadService.js";

export const uploadProject = async (req, res) => {

    console.log("FILE:", req.file);
    console.log("BODY:", req.body);

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded. Please attach a zip file."
            });
        }

        const result = await uploadProjectService(req.file);

        return res.status(200).json(result);

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
