import { useEffect, useState } from 'react'

export default function PredictionLab() {
    const [count, setCount] = useState(0)
    const [category, setCategory] = useState('all')

    useEffect(() => {
        console.log('effect A', count)
    })

    useEffect(() => {
        console.log('effect B')
    }, [])

    useEffect(() => {
        console.log('effect C', category)
    }, [category])

    async function inspectJson() {
        const promise = fetch('/data/events-all.json').then((response) => response.json())
        console.log('before await:', promise)
        console.log('after await:', await promise)
    }

    return (
        <section className="rounded-lg bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-xl font-semibold">Пять прогнозов</h2>
            <p className="mt-2 text-slate-600">Запишите прогноз, затем откройте Console.</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-700">
                <p className="m-0">Effect A</p>
                <p className="m-0">Effect B</p>
                <p className="m-0">Effect C</p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <button className="w-full min-w-0 whitespace-normal break-words text-left" type="button" onClick={() => setCount((value) => value + 1)}>Изменить счётчик: {count}</button>
                <button className="w-full min-w-0 whitespace-normal break-words text-left" type="button" onClick={() => setCategory((value) => value === 'all' ? 'tech' : 'all')}>Сменить category: {category}</button>
                <button className="w-full min-w-0 whitespace-normal break-words text-left" type="button" onClick={inspectJson}>Проверить response.json()</button>
            </div>
        </section>
    )
}