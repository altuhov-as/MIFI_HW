class Notification {
    taskTitle;
    prefix = "Задача";
    constructor(taskTitle) {
        this.taskTitle = taskTitle;
    }
    message() {
        return `${this.prefix}: ${this.taskTitle}`;
    }
}
class EmailNotification extends Notification {
    constructor(taskTitle) {
        super(taskTitle);
    }
    message() {
        return `${super.message()} | email`;
    }
}
class SmsNotification extends Notification {
    message() {
        return `${super.message()} | sms`;
    }
}
console.log(new EmailNotification("Проверить API").message());
console.log(new SmsNotification("Написать README").message());
export {};
