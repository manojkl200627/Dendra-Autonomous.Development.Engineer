import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const extractApiCalls = (parsedFiles) => {

    const apis = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            CallExpression(path) {

                const callee = path.node.callee;

                if (
                    callee.object?.name === "axios" ||
                    callee.name === "fetch"
                ) {

                    apis.push({
                        file: file.path
                    });

                }

            }

        });

    }

    return apis;

};