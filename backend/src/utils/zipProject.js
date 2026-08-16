import fs from "fs-extra";
import path from "path";
import { ZipArchive } from "archiver";

export const zipProject = (
    projectPath,
    zipPath
) => {

    return new Promise(
        async (resolve, reject) => {

            try {

                if (
                    !(await fs.pathExists(
                        projectPath
                    ))
                ) {

                    return reject(
                        new Error(
                            "Project folder does not exist."
                        )
                    );

                }

           
                const output =
                    fs.createWriteStream(
                        zipPath
                    );

                const archive =
                    new ZipArchive({
                        zlib: {
                            level: 9
                        }
                    });

                output.on(
                    "close",
                    () => {

                        console.log(
                            `ZIP created successfully: ${archive.pointer()} bytes`
                        );

                        resolve();

                    }
                );

                output.on(
                    "error",
                    reject
                );

                archive.on(
                    "error",
                    reject
                );

                archive.pipe(output);

                archive.directory(
                    projectPath,
                    path.basename(
                        projectPath
                    )
                );
                await archive.finalize();

            } catch (error) {

                reject(error);

            }

        }
    );
};