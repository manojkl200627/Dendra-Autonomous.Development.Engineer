import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const extractFunctions = (parsedFiles) => {

    const functions = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            FunctionDeclaration(path) {

                functions.push({
                    name: path.node.id?.name || "anonymous",
                    type: "FunctionDeclaration",
                    file: file.path,
                    start: path.node.loc.start.line,
                    end: path.node.loc.end.line
                });

            },

            VariableDeclarator(path) {

                if (
                    path.node.init &&
                    (
                        path.node.init.type === "ArrowFunctionExpression" ||
                        path.node.init.type === "FunctionExpression"
                    )
                ) {

                    functions.push({

                        name: path.node.id.name,

                        type: path.node.init.type,

                        file: file.path,

                        start: path.node.loc.start.line,

                        end: path.node.loc.end.line

                    });

                }

            }

        });

    }

    return functions;

};