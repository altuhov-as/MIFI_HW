import { useState, useEffect } from "react"

interface EventInfo {
  id: number,
  title: string,
  city: string,
  date: string
}



export default function EventsPage() {
  const [status, setStatus] = useState<EventInfo>
  const [events, setEvents] = useState<EventInfo[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  useEffect(() => {
    async function loadEvents() {
      setStatus('loading')

      try {
        const response = await fetch('/data/events-all.json')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data: EventInfo[] = await response.json()
        setEvents(data)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }

    void loadEvents()
  }, [])

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">События</h2>
      <p className="mt-2 text-slate-600">Каркас страницы готов. Загрузку, переключатель категории и карточки добавьте по заданию.</p>
    </section>
  )
}
