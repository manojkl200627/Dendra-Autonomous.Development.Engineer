import fs from "fs-extra";
import path from "path";

export const detectStack = async (rootPath, files) => {

    const stack = {
        frontend: [],
        backend: [],
        database: [],
        styling: [],
        buildTools: [],
        testing: [],
        other: []
    };

    for (const file of files) {

        if (file.name !== "package.json") continue;

        const packagePath = path.join(rootPath, file.path);

        let packageJson;

        try {

            packageJson = await fs.readJson(packagePath);

        } catch (err) {

            continue;

        }

        const dependencies = {
            ...(packageJson.dependencies || {}),
            ...(packageJson.devDependencies || {})
        };

        if (dependencies.react)
            stack.frontend.push("React");

        if (dependencies.next)
            stack.frontend.push("Next.js");

        if (dependencies.vue)
            stack.frontend.push("Vue");

        if (dependencies.angular)
            stack.frontend.push("Angular");

        if (dependencies.express)
            stack.backend.push("Express");

        if (dependencies.fastify)
            stack.backend.push("Fastify");

        if (dependencies.koa)
            stack.backend.push("Koa");

        if (dependencies.nest)
            stack.backend.push("NestJS");

        if (dependencies.mongoose)
            stack.database.push("MongoDB");

        if (dependencies.mongodb)
            stack.database.push("MongoDB");

        if (dependencies.mysql2)
            stack.database.push("MySQL");

        if (dependencies.pg)
            stack.database.push("PostgreSQL");

        if (dependencies.sqlite3)
            stack.database.push("SQLite");

        if (dependencies.redis)
            stack.database.push("Redis");

        if (dependencies.tailwindcss)
            stack.styling.push("Tailwind CSS");

        if (dependencies.bootstrap)
            stack.styling.push("Bootstrap");

        if (dependencies.sass)
            stack.styling.push("SASS");

        if (dependencies["styled-components"])
            stack.styling.push("Styled Components");

        if (dependencies.vite)
            stack.buildTools.push("Vite");

        if (dependencies.webpack)
            stack.buildTools.push("Webpack");

        if (dependencies.parcel)
            stack.buildTools.push("Parcel");

        if (dependencies.rollup)
            stack.buildTools.push("Rollup");

        if (dependencies.jest)
            stack.testing.push("Jest");

        if (dependencies.vitest)
            stack.testing.push("Vitest");

        if (dependencies.mocha)
            stack.testing.push("Mocha");

        if (dependencies.cypress)
            stack.testing.push("Cypress");

        if (dependencies["socket.io"])
            stack.other.push("Socket.io");

        if (dependencies.axios)
            stack.other.push("Axios");

    }

    // Remove duplicates
    stack.frontend = [...new Set(stack.frontend)];
    stack.backend = [...new Set(stack.backend)];
    stack.database = [...new Set(stack.database)];
    stack.styling = [...new Set(stack.styling)];
    stack.buildTools = [...new Set(stack.buildTools)];
    stack.testing = [...new Set(stack.testing)];
    stack.other = [...new Set(stack.other)];

    return stack;

};