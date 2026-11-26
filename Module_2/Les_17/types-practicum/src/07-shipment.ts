type ShipmentStatus = "created" | "in_transit" | "delivered";

interface Shipment {
    trackingId: string | number
    destination: string
    status: ShipmentStatus
    note?: string
}

type ShipmentFormatter = (shipment: Shipment) => string

function shipmentStatus(status: ShipmentStatus): string {

    switch (status) {
        case "created": return "Создано"
        case "in_transit": return "В пути"
        case "delivered": return "Доставлено"
        default: return ""
    }

}

function normalizeShipmentID(id: string | number): string {
    if (typeof id === "number") {
        return `#${id}`;
    }
    return id.trim().toUpperCase();
}

const formatShipment: ShipmentFormatter = (shipment) => {
    const note = shipment.note === undefined ? "без примечания" : shipment.note

    return `[${shipmentStatus(shipment.status)}] | ${normalizeShipmentID(shipment.trackingId)} | ${note}`
}


const shipments: Shipment[] = [
    { trackingId: "120", destination: "Казань", status: "created" },
    { trackingId: " ab-17 ", destination: "Омск", status: "in_transit", note: "хрупкое" },
    { trackingId: 305, destination: "Томск", status: "delivered", note: "оставить на стойке" },
]

shipments.forEach((s) => console.log(formatShipment(s)))