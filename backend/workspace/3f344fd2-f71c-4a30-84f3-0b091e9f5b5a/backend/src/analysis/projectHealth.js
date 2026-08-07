export const calculateHealth = (project) => {

    let score = 100;

    score -= project.security.length * 5;
    score -= project.architecture.length * 3;
    score -= project.duplicates.length * 2;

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