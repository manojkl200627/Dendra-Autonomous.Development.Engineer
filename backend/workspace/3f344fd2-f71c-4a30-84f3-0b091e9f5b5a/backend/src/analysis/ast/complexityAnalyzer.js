import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;

export const analyzeComplexity = (parsedFiles) => {

    const results = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            FunctionDeclaration(path) {

                const analysis = {
                    file: file.path,
                    name: path.node.id?.name || "anonymous",
                    lines:
                        path.node.loc.end.line -
                        path.node.loc.start.line +
                        1,
                    parameters:
                        path.node.params.length,
                    loops: 0,
                    conditions: 0,
                    returns: 0
                };

                path.traverse({

                    ForStatement() {
                        analysis.loops++;
                    },

                    WhileStatement() {
                        analysis.loops++;
                    },

                    DoWhileStatement() {
                        analysis.loops++;
                    },

                    IfStatement() {
                        analysis.conditions++;
                    },

                    SwitchStatement() {
                        analysis.conditions++;
                    },

                    ReturnStatement() {
                        analysis.returns++;
                    }

                });

                results.push(analysis);

            }

        });

    }

    return results;

};