interface PracticeTask {
    title: string
    done: boolean
    description?: string
}

function formatPracticeTask(task: PracticeTask): string {
    const description = task.description === undefined
        ? "Без описания"
        : task.description.toUpperCase()

    return `${task.title} – ${description}`
}

const fullTask: PracticeTask = {
    title: "Сверстать карточку",
    done: false,
    description: "проверить мобильную версию",
}

const shortTask: PracticeTask = {
    title: "Отправить отчёт",
    done: true,
}

console.log(formatPracticeTask(fullTask))
console.log(formatPracticeTask(shortTask))
