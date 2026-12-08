import type { Product } from "../types"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold">{product.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{product.category}</p>
      <p className="mt-2 font-medium">{product.price}</p>
    </article>
  )
}
