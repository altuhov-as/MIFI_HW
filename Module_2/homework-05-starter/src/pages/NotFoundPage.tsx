import { Link } from "react-router-dom"

export default function NotFoundPage() {
  return (
    <div className="mt-4">
      <p className="text-slate-600">Маршрут не найден</p>
      <Link to="/" className="mt-2 text-blue-700 underline">
        Вернуться в каталог
      </Link>
    </div>
  )
}
