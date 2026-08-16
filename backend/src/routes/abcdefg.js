

import express from "express";
import fs from "fs";
import path from "path";

const router2 = express.Router();

const safeJoin = (root, ...segments) => {

    const resolved = path.join(root, ...segments);

    const normalizedRoot = path.normalize(root + path.sep);
    const normalizedResolved = path.normalize(resolved);

    if (
        !normalizedResolved.startsWith(normalizedRoot) &&
        normalizedResolved !== path.normalize(root)
    ) {

        throw new Error(
            `Unsafe path rejected: ${segments.join("/")}`
        );

    }

    return resolved;

};

const getAnalyzeAiPath = (projectRoot) => {

    return path.join(
        projectRoot,
        "analyze-ai",
        "analyze-ai.json"
    );

};


const loadAnalyzeAi = (projectRoot) => {
    const analyzeAiPath = getAnalyzeAiPath(projectRoot);

    console.log("-----------------------------------------");
    console.log("Current Working Directory (cwd):", process.cwd());
    console.log("Looking for file at:", analyzeAiPath);
    console.log("Does path exist?", fs.existsSync(analyzeAiPath));
    console.log("-----------------------------------------");

    if (!fs.existsSync(analyzeAiPath)) {
        return null;
    }

    const raw = fs.readFileSync(analyzeAiPath, "utf-8");
    return JSON.parse(raw);
};






const saveAnalyzeAi = (projectRoot, data) => {

    const analyzeAiPath = getAnalyzeAiPath(projectRoot);

    fs.writeFileSync(
        analyzeAiPath,
        JSON.stringify(data, null, 2),
        "utf-8"
    );

};

router2.get("/orgg/plan/:projectId", (req, res) => {

    try {

        const { projectId } = req.params;

        const projectRoot = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        const analyzeAi = loadAnalyzeAi(projectRoot);

        if (!analyzeAi) {

            return res.status(404).json({
                success: false,
                message: "analyze-ai.json not found - run /api/orgg first"
            });

        }

        const summary = analyzeAi.map(entry => {

            const filePath =
                (entry.sourceFile && entry.sourceFile.path) ||
                entry.sourceFile;

            const hasChanges =
                !!(entry.result &&
                    entry.result.success &&
                    Array.isArray(entry.result.changes));

            return {
                index: entry.index,
                file: filePath,
                needsChanges: hasChanges,
                changesCount: hasChanges ? entry.result.changes.length : 0,
                applied: !!entry.applied,
                skipped: !!(entry.result && entry.result.skipped),
                reason: entry.result ? entry.result.reason : null
            };

        });

        return res.json({
            success: true,
            total: summary.length,
            pending: summary.filter(s => s.needsChanges && !s.applied).length,
            items: summary
        });

    } catch (error) {

        console.error("PLAN ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

router2.post("/orgg/apply", async (req, res) => {

    try {

        const { projectId, index } = req.body;

        if (!projectId) {

            return res.status(400).json({
                success: false,
                message: "projectId is required"
            });

        }

        if (index === undefined || index === null) {

            return res.status(400).json({
                success: false,
                message: "index is required"
            });

        }

        const projectRoot = path.join(
            process.cwd(),
            "workspace",
            projectId,
        );

        const analyzeAi = loadAnalyzeAi(projectRoot);
        console.log(analyzeAi)
        if (!analyzeAi) {

            return res.status(404).json({
                success: false,
                message: "analyze-ai.json not found - run /api/orgg first"
            });

        }

        const entry = analyzeAi.find(e => e.index === Number(index));

        if (!entry) {

            return res.status(404).json({
                success: false,
                message: `No entry found for index ${index}`
            });

        }

        if (entry.applied) {

            return res.status(409).json({
                success: false,
                message: `Index ${index} was already applied`,
                appliedAt: entry.appliedAt
            });

        }

        const result = entry.result;

        if (!result || !result.success || !Array.isArray(result.changes)) {

            return res.status(400).json({
                success: false,
                message: `Index ${index} has no changes to apply`,
                result
            });

        }

        const filesWritten = [];
        const filesSkipped = [];
        const filesUnchanged = [];

        for (const change of result.changes) {

            const { action, sourceFile, directory, fileName, newCode, updatedOriginalCode } = change;

            try {

                if (newCode) {

                    if (!directory || !fileName) {

                        filesSkipped.push({
                            change,
                            reason: "newCode present but missing directory/fileName"
                        });

                    } else {

                        const targetDir = safeJoin(projectRoot, directory);
                        const targetPath = safeJoin(targetDir, fileName);

                        fs.mkdirSync(targetDir, { recursive: true });
                        fs.writeFileSync(targetPath, newCode, "utf-8");

                        if (
                            action === "move" &&
                            sourceFile &&
                            (updatedOriginalCode === null || updatedOriginalCode === undefined)
                        ) {

                            const fromPath = safeJoin(projectRoot, sourceFile);

                            if (fs.existsSync(fromPath)) {
                                fs.unlinkSync(fromPath);
                            }

                        }

                        filesWritten.push({
                            action: action === "move" ? "move" : "create",
                            path: path.join(directory, fileName)
                        });

                    }

                }

            } catch (fileErr) {

                filesSkipped.push({ change, reason: fileErr.message });
                continue;

            }

            if (updatedOriginalCode === null || updatedOriginalCode === undefined) {

                if (sourceFile) {

                    filesUnchanged.push({
                        path: sourceFile,
                        reason: "updatedOriginalCode is null - no change needed"
                    });

                }

                continue;

            }

            if (!sourceFile) {

                filesSkipped.push({
                    change,
                    reason: "updatedOriginalCode present but sourceFile is missing"
                });

                continue;

            }

            try {

                const targetPath = safeJoin(projectRoot, sourceFile);

                fs.writeFileSync(targetPath, updatedOriginalCode, "utf-8");

                filesWritten.push({
                    action: "modify",
                    path: sourceFile
                });

            } catch (fileErr) {

                filesSkipped.push({ change, reason: fileErr.message });

            }

        }

        entry.applied = true;
        entry.appliedAt = new Date().toISOString();
        entry.appliedResult = { filesWritten, filesSkipped, filesUnchanged };

        saveAnalyzeAi(projectRoot, analyzeAi);

        return res.json({
            success: true,
            index: Number(index),
            filesWritten,
            filesSkipped,
            filesUnchanged
        });

    } catch (error) {

        console.error("APPLY ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

export default router2;