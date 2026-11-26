"use strict";
function statusLabel(status) {
    if (status === "todo") {
        return "К выполнению";
    }
    if (status === "doing") {
        return "В работе";
    }
    return "Готово";
}
function normalizePracticeId(id) {
    if (typeof id === "number") {
        return `#${id.toFixed(0)}`;
    }
    return id.trim().toUpperCase();
}
console.log(statusLabel("doing"));
console.log(normalizePracticeId(42));
console.log(normalizePracticeId(" task-7 "));
