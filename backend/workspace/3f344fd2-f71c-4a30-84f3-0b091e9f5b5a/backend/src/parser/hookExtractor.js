import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const extractHooks = (parsedFiles) => {

    const hooks = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            CallExpression(path) {

                const name = path.node.callee.name;

                if (name?.startsWith("use")) {

                    hooks.push({
                        file: file.path,
                        hook: name
                    });

                }

            }

        });

    }

    return hooks;

};