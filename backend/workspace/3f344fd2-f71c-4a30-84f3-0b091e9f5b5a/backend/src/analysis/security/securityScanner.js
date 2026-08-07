import { SECURITY_PATTERNS } from "../../patterns/securityPatterns.js";

export const scanSecurity = (project) => {

    const issues = [];

    for (const file of project.sourceFiles) {

        const lines = file.content.split(/\r?\n/);

        lines.forEach((line, index) => {

            SECURITY_PATTERNS.forEach(rule => {

                if (rule.pattern.test(line)) {

                    issues.push({

                        file: file.path,

                        line: index + 1,

                        severity: rule.severity,

                        rule: rule.name,

                        message: rule.message

                    });

                }

                rule.pattern.lastIndex = 0;

            });

        });

    }

    return issues;

};