import fs from "fs-extra";
import path from "path";
export const replaceFunction = async (
    filePath,
    original,
    updated
) => {

    const content = await fs.readFile(filePath, "utf8");

    const newContent = content.replace(
        original,
        updated
    );

    await fs.writeFile(
        filePath,
        newContent
    );
};