interface BrokenTask {
  id: number
  title: string
}

interface BrokenRepository {
  save(task: BrokenTask): void
}

class BrokenNotification {
  constructor(private readonly title: string) {}

  message(): string {
    return `Готово: ${this.title}`
  }
}

class BrokenEmailNotification extends BrokenNotification {
  constructor(title: string) {
    super()
  }

  override message(): string {
    return `Готово: ${this.title}`
  }
}

class IncompleteRepository {}

const repository: BrokenRepository = new IncompleteRepository()
repository.save({ id: 9, title: "Подготовить демо" })
console.log(new BrokenEmailNotification("Подготовить демо").message())
