import fs from "fs-extra";

export const applyFunctionReview = async (
    filePath,
    startLine,
    endLine,
    newCode
) => {

    const content = await fs.readFile(
        filePath,
        "utf8"
    );

    const lines = content.split("\n");

    lines.splice(
        startLine - 1,
        endLine - startLine + 1,
        newCode
    );

    await fs.writeFile(
        filePath,
        lines.join("\n"),
        "utf8"
    );
};