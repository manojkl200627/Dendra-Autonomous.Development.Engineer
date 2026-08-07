import { parseFile } from "./astParser.js";

export const parseProject = (sourceFiles) => {

    return sourceFiles.map(file => ({

        ...file,

        ast: parseFile(file.content)

    }));

};