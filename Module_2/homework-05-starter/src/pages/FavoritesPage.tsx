import type { Product } from "../types"
import ProductList from "../components/ProductList"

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
    <ProductList
      products={favoriteProducts}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
    />
  )
}
