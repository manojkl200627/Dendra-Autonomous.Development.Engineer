import fs from "fs";
import unzipper from "unzipper";

export const extractZip = async (zipPath, outputPath) => {

    return new Promise((resolve, reject) => {

        fs.createReadStream(zipPath)

            .pipe(unzipper.Extract({ path: outputPath }))

            .on("close", resolve)

            .on("error", reject);

    });

};