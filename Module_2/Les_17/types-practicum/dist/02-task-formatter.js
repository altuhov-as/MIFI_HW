"use strict";
const formatTask = (task) => {
    const mark = task.done ? "[x]" : "[ ]";
    return `${mark} ${task.title}`;
};
console.log(formatTask({ title: "Проверить договор", done: false }));
console.log(formatTask({ title: "Отправить отчёт", done: true }));
