import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const extractDatabaseCalls = (parsedFiles) => {

    const db = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            CallExpression(path) {

                const name = path.node.callee.property?.name;

                if (
                    [
                        "find",
                        "findOne",
                        "save",
                        "create",
                        "updateOne",
                        "deleteOne"
                    ].includes(name)
                ) {

                    db.push({
                        file: file.path,
                        operation: name
                    });

                }

            }

        });

    }

    return db;

};