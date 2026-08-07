import traverseModule from "@babel/traverse";

const traverse = traverseModule.default;
let functionId = 1;

export const extractFunctions = (parsedFiles) => {

    const functions = [];

    for (const file of parsedFiles) {

        traverse(file.ast, {

            FunctionDeclaration(path) {

                functions.push({
                    id: functionId++,
                    name:
                        path.node.id?.name ||
                        "anonymous",

                    type:
                        "FunctionDeclaration",

                    file:
                        file.path,

                    startLine:
                        path.node.loc.start.line,

                    endLine:
                        path.node.loc.end.line,

                    async:
                        path.node.async,

                    generator:
                        path.node.generator,

                    parameters:
                        path.node.params.map(p=>p.name),

                    source:
                        file.content.slice(
                            path.node.start,
                            path.node.end
                        )

                });

            },

            ArrowFunctionExpression(path){

                functions.push({
                    id: functionId++,
                    name:
                        path.parent.id?.name ||
                        "anonymous",

                    type:
                        "ArrowFunction",

                    file:
                        file.path,

                    startLine:
                        path.node.loc.start.line,

                    endLine:
                        path.node.loc.end.line,

                    async:
                        path.node.async,

                    generator:false,

                    parameters:
                        path.node.params.map(p=>p.name),

                    source:
                        file.content.slice(
                            path.node.start,
                            path.node.end
                        )

                });

            },

            FunctionExpression(path){

                functions.push({
                    id: functionId++,
                    name:
                        path.parent.id?.name ||
                        "anonymous",

                    type:
                        "FunctionExpression",

                    file:
                        file.path,

                    startLine:
                        path.node.loc.start.line,

                    endLine:
                        path.node.loc.end.line,

                    async:
                        path.node.async,

                    generator:
                        path.node.generator,

                    parameters:
                        path.node.params.map(p=>p.name),

                    source:
                        file.content.slice(
                            path.node.start,
                            path.node.end
                        )

                });

            },

            ClassMethod(path){

                functions.push({
                    id: functionId++,
                    name:
                        path.node.key.name,

                    type:
                        "ClassMethod",

                    file:
                        file.path,

                    startLine:
                        path.node.loc.start.line,

                    endLine:
                        path.node.loc.end.line,

                    async:
                        path.node.async,

                    generator:
                        path.node.generator,

                    parameters:
                        path.node.params.map(p=>p.name),

                    source:
                        file.content.slice(
                            path.node.start,
                            path.node.end
                        )

                });

            },

            ObjectMethod(path){

                functions.push({
                    id: functionId++,
                    name:
                        path.node.key.name,

                    type:
                        "ObjectMethod",

                    file:
                        file.path,

                    startLine:
                        path.node.loc.start.line,

                    endLine:
                        path.node.loc.end.line,

                    async:
                        path.node.async,

                    generator:
                        path.node.generator,

                    parameters:
                        path.node.params.map(p=>p.name),

                    source:
                        file.content.slice(
                            path.node.start,
                            path.node.end
                        )

                });

            }

        });

    }
    return functions;

};