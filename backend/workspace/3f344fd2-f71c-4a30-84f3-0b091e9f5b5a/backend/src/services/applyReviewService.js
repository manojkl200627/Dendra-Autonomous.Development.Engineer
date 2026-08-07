import fs from "fs-extra";

export const applyFunctionReview = async (
    filePath,
    start,
    end,
    newCode
) => {

    const content = await fs.readFile(
        filePath,
        "utf8"
    );

    const lines = content.split("\n");

    lines.splice(
        start - 1,
        end - start + 1,
        newCode
    );

    await fs.writeFile(
        filePath,
        lines.join("\n")
    );

};