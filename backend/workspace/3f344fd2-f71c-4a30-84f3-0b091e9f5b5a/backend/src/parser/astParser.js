import { parse } from "@babel/parser";

export const parseFile = (code) => {
    return parse(code, {
        sourceType: "module",
        plugins: [
            "jsx",
            "typescript",
            "classProperties"
        ]
    });
};