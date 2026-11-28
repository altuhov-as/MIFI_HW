const task = {
    id: 1,
    title: "Проверить API",
    done: false,
};
class TaskDraft {
    id;
    title;
    done = false;
    constructor(id, title) {
        this.id = id;
        this.title = title;
    }
    complete() {
        this.done = true;
    }
}
const first = new TaskDraft(1, "Проверить API");
const second = new TaskDraft(2, "Написать README");
console.log(first);
console.log(second);
export {};
