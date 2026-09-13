import path from "path";
import crypto from "crypto";

import { loadAnalysis, saveAnalysis } from "../services/cacheAnalysisService.js";
import { improveFunction } from "../ai/improveFunction.js";
import { replaceFunction } from "../services/replaceFunctionService.js";
import { getIO } from "../utils/SocketConnect.js";
export const improve = async (req, res) => {

    try {
        const ioo = getIO()
        const {
            projectId,
            functionId
        } = req.body;
        ioo.emit("load-imp-func",{
            value:2
        })
        const projectPath = path.join(
            process.cwd(),
            "workspace",
            projectId
        );
        ioo.emit("load-imp-func",{
            value:8
        })
        const project = await loadAnalysis(projectPath);

        ioo.emit("load-imp-func",{
            value:25
        })
        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project analysis not found."
            });
        }
        ioo.emit("load-imp-func",{
            value:30
        })
        const func = project.functions.find(
            f => f.id === Number(functionId)
        );

        const funckk = project.reviews.find(
            f => f.functionId === Number(functionId)
        );

ioo.emit("load-imp-func",{
            value:40
        })
        if (!func.history) {
            func.history = [];
        }

        if (!funckk.history) {
            funckk.history = [];
        }
        if (!func) {
            return res.status(404).json({
                success: false,
                message: "Function not found."
            });
        }
        if (!funckk) {
    return res.status(404).json({
        success: false,
        message: "Review not found."
    });
}
ioo.emit("load-imp-func",{
            value:45
        })
        const improvedCode = await improveFunction(func);
ioo.emit("load-imp-func",{
            value:55
        })
        if (!func.history) {
            func.history = [];
        }

        if (!funckk.history) {
            funckk.history = [];
        }

ioo.emit("load-imp-func",{
            value:60
        })
        const history = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            oldCode: func.source,
            newCode: improvedCode,
            status: "accepted"
        };
ioo.emit("load-imp-func",{
            value:70
        })


        func.history.push(history);
        funckk.history.push(history);

ioo.emit("load-imp-func",{
            value:75
        })
        func.source = improvedCode;
ioo.emit("load-imp-func",{
            value:80
        })
        await replaceFunction(
            path.join(projectPath, func.file),
            history.oldCode,
            history.newCode
        );
ioo.emit("load-imp-func",{
            value:90
        })
        await saveAnalysis(projectPath, project);

ioo.emit("load-imp-func",{
            value:100
        })
        return res.json({
            success: true,
            message: "Function improved successfully.",
            historyId: history.id,
            oldCode: history.oldCode,
            newCode: history.newCode
        });

    } catch (err) {


        console.error("=================================");
    console.error("IMPROVE FUNCTION FAILED");
    console.error("ERROR:", err);
    console.error("MESSAGE:", err?.message);
    console.error("STACK:", err?.stack);
    console.error("=================================");

    return res.status(500).json({
        success: false,
        message: err?.message || "Unknown server error"
    });


    }

};