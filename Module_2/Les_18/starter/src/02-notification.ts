class Notification {
    protected readonly prefix = "Задача"

    constructor(protected readonly taskTitle: string) { }

    message(): string {
        return `${this.prefix}: ${this.taskTitle}`
    }
}

class EmailNotification extends Notification {
    constructor(taskTitle: string) {
        super(taskTitle)
    }

    override message(): string {
        return `${super.message()} | email`
    }
}

class SmsNotification extends Notification {
    override message(): string {
        return `${super.message()} | sms`
    }
}

console.log(new EmailNotification("Проверить API").message())
console.log(new SmsNotification("Написать README").message())
