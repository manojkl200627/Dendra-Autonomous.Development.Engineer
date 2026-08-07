export const buildFunctionObjects = (
    functions,
    complexity,
    imports,
    exportsData,
    hooks,
    apiCalls,
    databaseCalls,
    sourceFiles
) => {

    return functions.map(func => ({

        ...func,

        complexity:
            complexity.find(c =>
                c.file === func.file &&
                c.name === func.name
            ) || null,

        imports:
            imports.filter(i =>
                i.file === func.file
            ),

        exports:
            exportsData.filter(e =>
                e.file === func.file
            ),

        hooks:
            hooks.filter(h =>
                h.file === func.file
            ),

        apiCalls:
            apiCalls.filter(a =>
                a.file === func.file
            ),

        databaseCalls:
            databaseCalls.filter(d =>
                d.file === func.file
            ),

        source:
            sourceFiles.find(f =>
                f.path === func.file
            )?.content || ""

    }));

};