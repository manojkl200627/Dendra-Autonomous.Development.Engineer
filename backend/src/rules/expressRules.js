export const expressRules = {

    requiredFolders: [
        "config",
        "controllers",
        "routes",
        "middlewares",
        "models",
        "services"
    ],

    requiredFiles: [
        ".env",
        "package.json"
    ],

    checks: [
        "db-in-config",
        "routes-separated",
        "controllers-thin"
    ]

};