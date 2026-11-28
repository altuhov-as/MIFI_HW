class Task {
    id;
    title;
    static createdCount = 0;
    done = false;
    constructor(id, title) {
        this.id = id;
        this.title = title;
        Task.createdCount += 1;
    }
    complete() {
        this.done = true;
    }
    status() {
        return this.done ? "готово" : "в работе";
    }
}
const firstTask = new Task(1, "Проверить API");
const secondTask = new Task(2, "Написать README");
firstTask.complete();
console.log(`${firstTask.id} | ${firstTask.title} | ${firstTask.status()}`);
console.log(`${secondTask.id} | ${secondTask.title} | ${secondTask.status()}`);
console.log(Task.createdCount);
export {};
