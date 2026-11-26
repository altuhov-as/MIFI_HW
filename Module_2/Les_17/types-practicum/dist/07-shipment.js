"use strict";
function shipmentStatus(status) {
    switch (status) {
        case "created": return "Создано";
        case "in_transit": return "В пути";
        case "delivered": return "Доставлено";
        default: return "";
    }
}
function normalizeShipmentID(id) {
    if (typeof id === "number") {
        return `#${id}`;
    }
    return id.trim().toUpperCase();
}
const formatShipment = (shipment) => {
    const note = shipment.note === undefined ? "без примечания" : shipment.note;
    return `[${shipmentStatus(shipment.status)}] | ${normalizeShipmentID(shipment.trackingId)} | ${note}`;
};
const shipments = [
    { trackingId: "120", destination: "Казань", status: "created" },
    { trackingId: " ab-17 ", destination: "Омск", status: "in_transit", note: "хрупкое" },
    { trackingId: 305, destination: "Томск", status: "delivered", note: "оставить на стойке" },
];
shipments.forEach((s) => console.log(formatShipment(s)));
