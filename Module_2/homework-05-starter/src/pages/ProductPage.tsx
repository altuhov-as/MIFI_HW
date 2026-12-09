import { useParams, Link } from "react-router-dom"
import type { Product } from "../types"

interface ProductPageProps {
  products: Product[]
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, favorites, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)
  const product = products.find((p) => p.id === productId)

  if (!product) {
    return (
      <div className="mt-4">
        <p className="text-slate-600">Товар не найден</p>
        <Link to="/" className="mt-2 text-blue-700 underline">
          Вернуться в каталог
        </Link>
      </div>
    )
  }

  return (
    <article className="mt-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">{product.title}</h2>
      <p className="mt-2 text-sm text-slate-500">{product.category}</p>
      <p className="mt-2 text-lg font-medium">{product.price}</p>
      <button
        type="button"
        className="mt-4 text-sm"
        onClick={() => onToggleFavorite(product.id)}
      >
        {favorites.includes(product.id) ? "Удалить из избранного" : "В избранное"}
      </button>
    </article>
  )
}
