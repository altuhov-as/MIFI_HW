class InMemoryTaskRepository {
    tasks = [];
    save(task) {
        this.tasks.push(task);
    }
    findById(id) {
        return this.tasks.find((task) => task.id === id);
    }
}
class UrgentTaskRepository {
    tasks = [];
    save(task) {
        this.tasks.push(task);
    }
    findById(id) {
        return this.tasks.find((task) => task.id === id);
    }
}
class TaskService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    create(task) {
        this.repository.save(task);
    }
}
const repository = new InMemoryTaskRepository();
const service = new TaskService(repository);
service.create({ id: 7, title: "Проверить API" });
const found = repository.findById(7);
if (found !== undefined) {
    console.log(found.title);
}
const urgentRepository = new UrgentTaskRepository();
const urgentService = new TaskService(urgentRepository);
service.create({ id: 7, title: "Проверить Urgent" });
export {};
