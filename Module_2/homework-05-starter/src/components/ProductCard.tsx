import { Link } from "react-router-dom"
import type { Product } from "../types"

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <Link to={`/products/${product.id}`} className="text-base font-semibold text-blue-700 underline hover:text-blue-900">
          {product.title}
        </Link>
        <p className="mt-1 text-sm text-slate-500">{product.category}</p>
        <p className="mt-2 font-medium">{product.price}</p>
      </div>
      <button
        type="button"
        className="mt-3 self-start text-sm"
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFavorite ? "Удалить из избранного" : "В избранное"}
      </button>
    </article>
  )
}
