import { createPatch } from "diff";

export const generateDiff = (
    fileName,
    original,
    updated
) => {

    return createPatch(
        fileName,
        original,
        updated
    );

};