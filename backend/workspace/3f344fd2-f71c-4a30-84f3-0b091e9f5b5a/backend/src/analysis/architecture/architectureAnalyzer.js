export const architectureAnalyzer = (project) => {

    const report = [];

    for (const file of project.sourceFiles) {

        if (
            file.content.includes("mongoose.connect(") &&
            !file.path.includes("config")
        ) {

            report.push({

                rule: "db-in-config",

                passed: false,

                severity: "high",

                file: file.path,

                message:
                    "Move MongoDB connection into config/db.js"

            });

        }

    }

    return report;

};