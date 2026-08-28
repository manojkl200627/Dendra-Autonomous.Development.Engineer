// export const calculateHealth = (project) => {

//     let score = 100;
//     score -= project.security.length * 5;
//     score -= project.architecture.length * 3;
//     score -= project.duplicates.length * 2;
//     score = Math.max(0, score);
//     return {
//      score,
//         grade:
//             score > 90 ? "A" :
//             score > 80 ? "B" :
//             score > 70 ? "C" :
//             "D"
//     };
// };



export const calculateHealth = (project) => {

    let score = 100;

    const securityCount = Array.isArray(project.security)
        ? project.security.length
        : 0;

    const architectureCount = Array.isArray(project.architecture)
        ? project.architecture.length
        : 0;

    const duplicateCount = Array.isArray(project.duplicates)
        ? project.duplicates.length
        : 0;

    score -= securityCount * 5;
    score -= architectureCount * 3;
    score -= duplicateCount * 2;

    score = Math.max(0, score);

    return {
        score,

        grade:
            score > 90 ? "A" :
            score > 80 ? "B" :
            score > 70 ? "C" :
            "D"
    };
};