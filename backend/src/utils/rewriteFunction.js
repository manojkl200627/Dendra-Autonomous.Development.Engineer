import fs from "fs-extra";

export const rewriteFunction = async (
    filePath,
    original,
    updated
)=>{

    const content =
        await fs.readFile(filePath,"utf8");

    const newContent =
        content.replace(
            original,
            updated
        );

    await fs.writeFile(
        filePath,
        newContent
    );

};