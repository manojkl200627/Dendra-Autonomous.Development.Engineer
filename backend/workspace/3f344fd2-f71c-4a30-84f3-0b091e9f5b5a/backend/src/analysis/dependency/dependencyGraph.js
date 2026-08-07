
import traverseModule from "@babel/traverse";

const traverse = traverseModule.default;
export const buildDependencyGraph = (parsedFiles) => {

    const graph = [];

    for (const file of parsedFiles) {

        const dependencies = [];

        traverse(file.ast, {

            ImportDeclaration(path) {

                dependencies.push({
                    type: "import",
                    source: path.node.source.value
                });

            },

            ExportNamedDeclaration(path) {

                if (path.node.source) {

                    dependencies.push({
                        type: "export",
                        source: path.node.source.value
                    });

                }

            }

        });

        graph.push({

            file: file.path,

            dependencies

        });

    }

    return graph;

};