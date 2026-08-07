import * as archiver from "archiver";
import fs from "fs";

export const zipProject = (
    source,
    output
)=>{

    return new Promise((resolve,reject)=>{

        const archive = archiver("zip");

        const stream =
            fs.createWriteStream(output);

        archive.directory(source,false);

        archive.pipe(stream);

        archive.finalize();

        stream.on("close",resolve);

        archive.on("error",reject);

    });

};