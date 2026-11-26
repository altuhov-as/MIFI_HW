"use strict";
const normalizeId = (id) => {
    if (typeof id === "number") {
        return `ID-${id.toFixed().padStart(5, "0")}`;
    }
    return id.trim().toUpperCase();
};
console.log(normalizeId(42));
console.log(normalizeId(' task-47 '));
