class DeliveryMessage {
    constructor(protected readonly recipient: string) { }
    render(): string {
        return `получаетль ${this.recipient}`
    }
}

class EmailDeliveryMessage extends DeliveryMessage {
    override render(): string {
        return `email: ${super.render()}`
    }
}

class PushDeliveryMessage extends DeliveryMessage {
    override render(): string {
        return `push ${super.render()}`
    }
}

const email = new EmailDeliveryMessage("ivan@example.com")
const push = new PushDeliveryMessage("@ivan")

console.log(email.render())
console.log(push.render())

console.log("Полиморфизм")

const notiMassive: DeliveryMessage[] = [email, push]

notiMassive.forEach((n) => console.log(n))