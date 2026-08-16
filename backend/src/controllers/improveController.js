import path from "path";
import crypto from "crypto";

import { loadAnalysis, saveAnalysis } from "../services/cacheAnalysisService.js";
import { improveFunction } from "../ai/improveFunction.js";
import { replaceFunction } from "../services/replaceFunctionService.js";

export const improve = async (req, res) => {

    try {

        const {
            projectId,
            functionId
        } = req.body;

        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );

        const project = await loadAnalysis(projectPath);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project analysis not found."
            });
        }

        const func = project.functions.find(
            f => f.id === Number(functionId)
        );

        if (!func) {
            return res.status(404).json({
                success: false,
                message: "Function not found."
            });
        }

        const improvedCode = await improveFunction(func);

        if (!func.history) {
            func.history = [];
        }

        const history = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            oldCode: func.source,
            newCode: improvedCode,
            status: "accepted"
        };

        func.history.push(history);

        func.source = improvedCode;

        await replaceFunction(
            path.join(projectPath, func.file),
            history.oldCode,
            history.newCode
        );

        await saveAnalysis(projectPath, project);

        return res.json({
            success: true,
            message: "Function improved successfully.",
            historyId: history.id,
            oldCode: history.oldCode,
            newCode: history.newCode
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};