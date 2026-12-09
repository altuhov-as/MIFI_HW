import type { Product } from "../types"
import ProductCard from "../components/ProductCard"

interface FavoritesPageProps {
  products: Product[]
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, favorites, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((p) => favorites.includes(p.id))

  if (favoriteProducts.length === 0) {
    return <p className="mt-4 text-slate-600">В избранном пока ничего нет</p>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {favoriteProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={true}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
