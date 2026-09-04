import path from "path";
import fs from "fs-extra"
import { getIO } from "../utils/SocketConnect.js";
export const loadAnalysis = async (
    projectPath
) => {
    const ioo = getIO()
ioo.emit("load-imp-func",{
            value:12
        })
    const file = path.join(
        projectPath,
        "analysis",
        "analysis.json"
    );
ioo.emit("load-imp-func",{
            value:18
        })
    if (!(await fs.pathExists(file))) {
        return null;
    }
ioo.emit("load-imp-func",{
            value:20
        })
    return await fs.readJson(file);

};