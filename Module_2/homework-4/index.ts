type DeliveryMethod = "pickup" | "courier"

interface Order {
    title: string                          // название товара
    price: number                          // цена одной единицы
    quantity: number                       // количество
    deliveryMethod: DeliveryMethod         // способ получения
    urgent: boolean
}

const DELIVERY_COSTS: Record<DeliveryMethod, number> = {
    pickup: 0,
    courier: 300,
};

const URGENT_SURCHARGE = 500;

function calculateOrder(order: Order) {
    const subtotal = order.price * order.quantity;
    const deliveryCost = DELIVERY_COSTS[order.deliveryMethod];
    const urgentSurcharge = order.urgent ? URGENT_SURCHARGE : 0;
    const total = subtotal + deliveryCost + urgentSurcharge;

    return {
        subtotal,
        deliveryCost,
        urgentSurcharge,
        total,
    };
}

function printOrder(order: Order): void {
    const { subtotal, deliveryCost, urgentSurcharge, total } = calculateOrder(order);
    console.log(
        `${order.title} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgentSurcharge} | итого: ${total}`
    );
}

function validateOrder(order: Order): string | null {
    if (!order.title || typeof order.title !== "string") {
        return "Название товара должно быть непустой строкой";
    }

    if (order.price <= 0 || !Number.isFinite(order.price)) {
        return "Цена должна быть неотрицательным конечным числом";
    }

    if (order.quantity < 0) {
        return "Количество должно быть неотрицательным числом";
    }

    return null;
}

// Проверочные заказы
const order1: Order = {
    title: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    urgent: false,
};

const order2: Order = {
    title: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    urgent: true,
};

const order3: Order = {
    title: "Значок",
    price: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    urgent: false,
};

const order4: Order = {
    title: "Плакат",
    price: -100,
    quantity: 1,
    deliveryMethod: "courier",
    urgent: false,
};

printOrder(order1);
printOrder(order2);
