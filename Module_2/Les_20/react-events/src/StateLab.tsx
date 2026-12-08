import { useState, type SubmitEvent } from "react";


function makeCityId() {
    return crypto.randomUUID()
}


export default function StateLab() {
    const [favorite, setFavorite] = useState(false)
    const [query, setQuery] = useState('')
    const [cities, setCities] = useState([
        { id: 'moscow', name: 'Москва' },
        { id: 'kazan', name: 'Казань' },
    ]);

    const visibleCities = cities.filter(city =>
        city.name.toLowerCase().includes(query.trim().toLowerCase()),
    );

    function addCity() {
        const name = query.trim()

        if (!name) {
            return
        }

        const newCity = { id: makeCityId(), name }
        setCities(current => [...current, newCity])
        setQuery('')
    }

    function submitQuery(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        addCity()
    }

    function toggleFavorite() {
        setFavorite(value => !value)
    }

    return (
        <section>
            <h2>проверка состояния</h2>
            <button type="button" onClick={toggleFavorite}>
                {favorite ? 'Убрать из избранного' : 'В избранное'}
            </button>
            {favorite && <p>Сохранено в избранном</p>}
            <form onSubmit={submitQuery}>
                <label>
                    Город
                    <input
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                    />
                </label>
                <button type="submit">Проверить</button>
            </form>
            <p>Найдено: {visibleCities.length}</p>
            {visibleCities.length === 0 && <p>По вашему запросу событий нет</p>}
            <ul>
                {visibleCities.map(city => (
                    <li key={city.id}>{city.name}</li>
                ))}
            </ul>

        </section>
    )
}


