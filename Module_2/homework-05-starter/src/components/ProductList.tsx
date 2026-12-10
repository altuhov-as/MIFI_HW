import type { Product } from "../types"
import ProductCard from "./ProductCard"

interface ProductListProps {
  products: Product[]
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductList({ products, favorites, onToggleFavorite }: ProductListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
