// export const detectDuplicates = (functions) => {
//     const duplicates = [];
//     for (let i = 0; i < functions.length; i++) {
//         for (let j = i + 1; j < functions.length; j++) {
//             const first = normalize(functions[i].source);
//             const second = normalize(functions[j].source);
//             const similarity = calculateSimilarity(
//                 first,
//                 second
//             );
//             if (similarity >= 80) {
//                 duplicates.push({
//                     function1: {
//                         name: functions[i].name,
//                         file: functions[i].file
//                     },
//                     function2: {
//                         name: functions[j].name,
//                         file: functions[j].file
//                     },
//                     similarity
//                 });
//             }
//         }
//     }
//     return duplicates;
// };
// function normalize(code) {
//     return code
//         .replace(/\s+/g, "")
//         .toLowerCase();
// }
// function calculateSimilarity(a, b) {
//   const min = Math.min(a.length, b.length);
//     let same = 0;
//     for (let i = 0; i < min; i++) {
//         if (a[i] === b[i]) {
//             same++;
//         }
//     }
//     return Math.round(
//         (same / Math.max(a.length, b.length)) * 100
//     );
// }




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

            // Skip empty functions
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