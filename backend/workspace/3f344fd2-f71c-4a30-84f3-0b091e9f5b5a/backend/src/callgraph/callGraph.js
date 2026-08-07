import traverseModule from "@babel/traverse";

const traverse = traverseModule.default;

export const buildCallGraph = (parsedFiles) => {

    const graph = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            FunctionDeclaration(path) {

                const calls = [];

                path.traverse({

                    CallExpression(callPath) {

                        if (
                            callPath.node.callee.type === "Identifier"
                        ) {

                            calls.push(
                                callPath.node.callee.name
                            );

                        }

                    }

                });

                graph.push({

                    file: file.path,

                    function: path.node.id?.name,

                    calls

                });

            }

        });

    }

    return graph;

};