interface TaskRecord {
    id: number
    title: string
}

interface TaskRepository {
    save(task: TaskRecord): void
    findById(id: number): TaskRecord | undefined
}

class InMemoryTaskRepository implements TaskRepository {
    private tasks: TaskRecord[] = []

    save(task: TaskRecord): void {
        this.tasks.push(task)
    }

    findById(id: number): TaskRecord | undefined {
        return this.tasks.find((task) => task.id === id)
    }
}


class UrgentTaskRepository implements TaskRepository {
    private tasks: TaskRecord[] = []

    save(task: TaskRecord): void {
        this.tasks.push(task)
    }

    findById(id: number): TaskRecord | undefined {
        return this.tasks.find((task) => task.id === id)
    }
}


class TaskService {
    constructor(private readonly repository: TaskRepository) { }

    create(task: TaskRecord): void {
        this.repository.save(task)
    }
}

const repository = new InMemoryTaskRepository()
const service = new TaskService(repository)
service.create({ id: 7, title: "Проверить API" })
const found = repository.findById(7)

if (found !== undefined) {
    console.log(found.title)
}

const urgentRepository = new UrgentTaskRepository()
const urgentService = new TaskService(urgentRepository)
service.create({ id: 7, title: "Проверить Urgent" })