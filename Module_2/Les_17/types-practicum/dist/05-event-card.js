"use strict";
function lableStatus(status) {
    switch (status) {
        case "planned": return "запланировано";
        case "started": return "идёт";
        case "finished": return "завершено";
        default: return "";
    }
}
const formatEvent = (ourEvent) => {
    const place = ourEvent.place === undefined ? "место не указано" : ourEvent.place;
    return `[${lableStatus(ourEvent.status)}] ${ourEvent.title} - ${place}`;
};
const events = [
    { title: "Лекция", status: "planned", place: "Аудитория 101" },
    { title: "Практикум", status: "started" },
    { title: "Разбор", status: "finished", place: "Онлайн" }
];
