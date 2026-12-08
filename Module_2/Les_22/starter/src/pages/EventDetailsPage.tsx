import { useEffect, useState } from 'react'

interface EventInfo {
  id: string
  title: string
  city: string
  date: string
}

export default function EventDetailsPage() {
  const [events, setEvents] = useState<EventInfo[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    async function loadEvents() {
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

  if (status === 'loading') return <p className="mt-4 text-slate-600">Загрузка события…</p>
  if (status === 'error') return <p className="mt-4 text-red-700">Не удалось загрузить событие.</p>

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      {/* В задаче 9 добавьте поиск события по ID, оба результата и ссылку назад. */}
    </section>
  )
}
