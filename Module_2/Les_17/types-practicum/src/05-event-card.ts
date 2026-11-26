type EventStatus = 'planned' | "started" | 'finished'

interface EventCard {
    title: string
    status: EventStatus
    place?: string
}

type EventFormatter = (event: EventCard) => string

function lableStatus(status: EventStatus): string {

    switch (status) {
        case "planned": return "запланировано"
        case "started": return "идёт"
        case "finished": return "завершено"
        default: return ""
    }

}

const formatEvent: EventFormatter = (ourEvent) => {
    const place = ourEvent.place === undefined ? "место не указано" : ourEvent.place

    return `[${lableStatus(ourEvent.status)}] ${ourEvent.title} - ${place}`
}


const events: EventCard[] = [
    { title: "Лекция", status: "planned", place: "Аудитория 101" },
    { title: "Практикум", status: "started" },
    { title: "Разбор", status: "finished", place: "Онлайн" }
]