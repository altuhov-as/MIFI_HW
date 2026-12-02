type DeliveryMethod = "pickup" | "courier"

interface Order {
    title: string
    price: number
    quantity: number
    deliveryMethod: DeliveryMethod
    urgent: boolean
}

const DELIVERY_COSTS: Record<DeliveryMethod, number> = {
    pickup: 0,
    courier: 300,
}

const URGENT_SURCHARGE = 500

function calculateOrder(order: Order) {
    const subtotal = order.price * order.quantity
    const deliveryCost = DELIVERY_COSTS[order.deliveryMethod]
    const urgentSurcharge = order.urgent ? URGENT_SURCHARGE : 0
    const total = subtotal + deliveryCost + urgentSurcharge

    return {
        subtotal,
        deliveryCost,
        urgentSurcharge,
        total,
    }
}

function printOrder(order: Order): void {
    const error = validateOrder(order)
    if (error !== null) {
        console.log(error)
        return
    }
    const { subtotal, deliveryCost, urgentSurcharge, total } = calculateOrder(order)
    console.log(
        `${order.title} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgentSurcharge} | итого: ${total}`
    )
}

function validateOrder(order: Order): string | null {
    if (typeof order.title !== "string" || order.title.trim() === "") {
        return "Название товара должно быть непустой строкой"
    }

    if (!Number.isFinite(order.price) || order.price <= 0) {
        return "Цена должна быть неотрицательным конечным числом"
    }

    if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
        return "Количество должно быть положительным целым числом"
    }

    return null
}

// Проверочные заказы
const orders: Order[] = [
    {
        title: "Набор стикеров",
        price: 250,
        quantity: 4,
        deliveryMethod: "pickup",
        urgent: false,
    },
    {
        title: "Футболка",
        price: 1200,
        quantity: 2,
        deliveryMethod: "courier",
        urgent: true,
    },
    {
        title: "Значок",
        price: 150,
        quantity: 0,
        deliveryMethod: "pickup",
        urgent: false,
    },
    {
        title: "Плакат",
        price: -100,
        quantity: 1,
        deliveryMethod: "courier",
        urgent: false,
    },
]

orders.forEach(order => printOrder(order))
