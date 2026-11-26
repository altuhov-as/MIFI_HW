"use strict";
function formatPracticeTask(task) {
    const description = task.description === undefined
        ? "Без описания"
        : task.description.toUpperCase();
    return `${task.title} – ${description}`;
}
const fullTask = {
    title: "Сверстать карточку",
    done: false,
    description: "проверить мобильную версию",
};
const shortTask = {
    title: "Отправить отчёт",
    done: true,
};
console.log(formatPracticeTask(fullTask));
console.log(formatPracticeTask(shortTask));
