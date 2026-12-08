import { Link, Route, Routes } from 'react-router-dom'
import AboutPage from './pages/AboutPage'
import EventsPage from './pages/EventsPage'
import LocalEventsPage from './LocalEventsPage'
import { useState, type SubmitEvent } from "react";
import AfishaHeader from "./AfishaHeder";
import "./App.css";
import EventCard from "./EventCard";
import EventSection from "./EventSection";

interface EventInfo {
  id: string;
  title: string;
  city: string;
  date: string;
}

export default function App() {
  // После показа первой карточки добавьте общий массив favoriteIds и callback.
  // Владелец состояния остаётся здесь, чтобы значение переживало /about → /.
  const [favoriteIds] = useState<string[]>([])
  return (
    <main className="mx-auto max-w-4xl p-6">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">Афиша научных событий</h1>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-blue-700 underline">
          <Link to="/">События</Link>
          <Link to="/local">Моя афиша</Link>
          <Link to="/about">О проекте</Link>
        </nav>
      </header>
      <p className="mb-4 text-slate-700">В избранном: {favoriteIds.length}</p>
      <Routes>
        <Route path="/" element={<EventsPage />} />
        <Route path="/local" element={<LocalEventsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<p className="text-red-700">Маршрут не найден.</p>} />
      </Routes>
    </main>
  )
}

const initialEvents: EventInfo[] = [
  { id: "event-1", title: "Ночь музеев", city: "Москва", date: "16 мая" },
  { id: "event-2", title: "Фестиваль науки", city: "Казань", date: "18 мая" },
];

function makeEventId() {
  return crypto.randomUUID();
}

// function App() {
//   const [events, setEvents] = useState(initialEvents);
//   const [city, setCity] = useState("");
//   const [eventCity, setEventCity] = useState("");
//   const [eventName, setEventName] = useState("");
//   const [eventDate, setEventDate] = useState("");

//   const visibleEvents = events.filter((event) =>
//     event.city.toLowerCase().includes(city.trim().toLowerCase()),
//   );

//   function submitCity(event: SubmitEvent<HTMLFormElement>) {
//     event.preventDefault();
//   }

//   function addEvent(event: SubmitEvent<HTMLFormElement>) {
//     event.preventDefault();
//     const cleanName = eventName.trim();
//     const cleanCity = eventCity.trim();
//     const cleanDate = eventDate.trim();

//     if (!(cleanName && cleanCity && cleanDate)) {
//       return;
//     }

//     const newEvent: EventInfo = {
//       id: makeEventId(),
//       title: cleanName,
//       city: cleanCity,
//       date: cleanDate,
//     };

//     setEvents((current) => [...current, newEvent]);
//     setEventCity("");
//     setEventName("");
//     setEventDate("");
//   }

//   return (
//     <main className="hero">
//       <AfishaHeader />
//       <form onSubmit={submitCity}>
//         <label>
//           Город
//           <input
//             value={city}
//             onChange={(event) => setCity(event.target.value)}
//           />
//         </label>
//         <button type="submit">Проверить</button>
//       </form>
//       <p>Найдено: {visibleEvents.length}</p>
//       <EventSection title="Ближайшие события">
//         {visibleEvents.map((event) => (
//           <EventCard
//             key={event.id}
//             title={event.title}
//             city={event.city}
//             date={event.date}
//           />
//         ))}
//       </EventSection>
//       <h2>Новое событие</h2>
//       <form onSubmit={addEvent}>
//         <label>Название
//           <input
//             value={eventName}
//             onChange={(event) => setEventName(event.target.value)}
//           />
//         </label>
//         <label>Город
//           <input
//             value={eventCity}
//             onChange={(event) => setEventCity(event.target.value)}
//           />
//         </label>
//         <label>Дата
//           <input
//             value={eventDate}
//             onChange={(event) => setEventDate(event.target.value)}
//           />
//         </label>
//         <button type="submit">Добавить событие</button>
//       </form>
//     </main>
//   );
// }

// export default App;
