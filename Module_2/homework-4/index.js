"use strict";
const DELIVERY_COSTS = {
    pickup: 0,
    courier: 300,
};
const URGENT_SURCHARGE = 500;
function calculateOrder(order) {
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
function printOrder(order) {
    const { subtotal, deliveryCost, urgentSurcharge, total } = calculateOrder(order);
    console.log(`${order.title} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgentSurcharge} | итого: ${total}`);
}
// Проверочные заказы
const order1 = {
    title: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    urgent: false,
};
const order2 = {
    title: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    urgent: true,
};
printOrder(order1);
printOrder(order2);
