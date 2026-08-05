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



// import fs from "fs";
// import unzipper from "unzipper";

// export async function extractZip(zipPath, outputPath) {
//     return new Promise((resolve, reject) => {
//         fs.createReadStream(zipPath)
//             .pipe(unzipper.Extract({ path: outputPath }))
//             .on("close", () => {
//                 console.log("Extraction completed");
//                 resolve();
//             })
//             .on("error", (err) => {
//                 console.error("Extraction Error:", err);
//                 reject(err);
//             });
//     });
// }