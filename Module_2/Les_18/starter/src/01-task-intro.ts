interface Completable {
    complete(): void
}

class Task implements Completable {
    static createdCount = 0
    private done = false

    constructor(
        public readonly id: number,
        public title: string,
    ) {
        Task.createdCount += 1
    }

    complete(): void {
        this.done = true
    }

    status(): string {
        return this.done ? "готово" : "в работе"
    }
}

const firstTask = new Task(1, "Проверить API")
const secondTask = new Task(2, "Написать README")
firstTask.complete()

console.log(`${firstTask.id} | ${firstTask.title} | ${firstTask.status()}`)
console.log(`${secondTask.id} | ${secondTask.title} | ${secondTask.status()}`)
console.log(Task.createdCount)
