export const detectDuplicates = (functions) => {

    const duplicates = [];

    // Normalize every function only once
    const normalizedFunctions = functions.map((fn) => ({
        ...fn,
        normalizedSource: normalize(fn.source || "")
    }));

    for (let i = 0; i < normalizedFunctions.length; i++) {

        const first = normalizedFunctions[i];

        for (let j = i + 1; j < normalizedFunctions.length; j++) {

            const second = normalizedFunctions[j];

            
            if (!first.normalizedSource || !second.normalizedSource) {
                continue;
            }

            const similarity = calculateSimilarity(
                first.normalizedSource,
                second.normalizedSource
            );

            if (similarity >= 80) {

                duplicates.push({
                    function1: {
                        name: first.name,
                        file: first.file
                    },

                    function2: {
                        name: second.name,
                        file: second.file
                    },

                    similarity
                });
            }
        }
    }

    return duplicates;
};


function normalize(code) {

    return code
        .replace(/\s+/g, "")
        .toLowerCase();

}


function calculateSimilarity(a, b) {

    if (!a.length || !b.length) {
        return 0;
    }

    const min = Math.min(a.length, b.length);

    let same = 0;

    for (let i = 0; i < min; i++) {

        if (a[i] === b[i]) {
            same++;
        }

    }

    return Math.round(
        (same / Math.max(a.length, b.length)) * 100
    );
}