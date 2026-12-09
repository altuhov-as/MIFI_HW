import { Link } from "react-router-dom"

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <nav className="mb-6 flex gap-6">
      <Link to="/">Каталог</Link>
      <Link to="/favorites">
        Избранное ({favoriteCount})
      </Link>
    </nav>
  )
}
