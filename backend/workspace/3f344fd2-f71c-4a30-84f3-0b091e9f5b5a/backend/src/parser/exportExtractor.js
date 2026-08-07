import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const extractExports = (parsedFiles) => {

    const exports = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            ExportDefaultDeclaration(path) {

                exports.push({
                    file: file.path,
                    type: "default"
                });

            },

            ExportNamedDeclaration(path) {

                exports.push({
                    file: file.path,
                    type: "named"
                });

            }

        });

    }

    return exports;

};