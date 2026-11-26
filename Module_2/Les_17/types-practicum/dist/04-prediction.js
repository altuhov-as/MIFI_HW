"use strict";
function predictionNormalize(id) {
    if (typeof id === "number") {
        return `ID-${id.toFixed(0)}`;
    }
    return id.toUpperCase();
}
console.log(predictionNormalize(7));
console.log(predictionNormalize("task-2"));
