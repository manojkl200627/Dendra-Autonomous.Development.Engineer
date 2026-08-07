import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const extractImports = (parsedFiles) => {

    const imports = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            ImportDeclaration(path) {

                imports.push({
                    file: file.path,
                    source: path.node.source.value
                });

            }

        });

    }

    return imports;

};