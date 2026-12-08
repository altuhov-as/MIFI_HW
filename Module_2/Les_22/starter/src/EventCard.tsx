import { useState } from "react"

interface EventCardProos {
    title: string
    city: string
    date: string
}

export default function EventCard({ title, city, date }: EventCardProos) {
    const [favorite, setFavorite] = useState(false);

    function toggleFavorite() {
        setFavorite(value => !value)
    }

    return (
        <article>
            <h3>{title}</h3>
            <p>{city}</p>
            <p>{date}</p>
            <button type="button" onClick={toggleFavorite}>
                В избранное
            </button>
            {favorite && <p>Сохранено в избранном</p>}
        </article>
    )
}