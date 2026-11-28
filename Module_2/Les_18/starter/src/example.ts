const task = {
    id: 1,
    title: "Проверить API",
    done: false,
}

class TaskDraft {
    id: number
    title: string
    done = false

    constructor(id: number, title: string) {
        this.id = id
        this.title = title
    }

    complete(): void {
        this.done = true
    }
}

const first = new TaskDraft(1, "Проверить API")
const second = new TaskDraft(2, "Написать README")


console.log(first)
console.log(second)


