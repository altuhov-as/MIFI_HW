import type { Product } from "../types"
import SearchForm from "../components/SearchForm"
import ProductCard from "../components/ProductCard"
import RequestState from "../components/RequestState"

interface CatalogPageProps {
  products: Product[]
  status: "loading" | "ready" | "error"
  query: string
  searchError: string
  submitted: boolean
  onQueryChange: (value: string) => void
  onSearch: (event: React.FormEvent<HTMLFormElement>) => void
  onToggleFavorite: (id: number) => void
  favorites: number[]
}

export default function CatalogPage({
  products,
  status,
  query,
  searchError,
  submitted,
  onQueryChange,
  onSearch,
  onToggleFavorite,
  favorites,
}: CatalogPageProps) {
  let filtered: Product[] = products

  if (submitted && searchError === "") {
    const trimmed = query.trim().toLowerCase()
    filtered = products.filter((product) =>
      product.title.toLowerCase().includes(trimmed)
    )
  }

  if (status === "loading") {
    return <RequestState status="loading" />
  }

  if (status === "error") {
    return <RequestState status="error" />
  }

  return (
    <div>
      <SearchForm
        value={query}
        error={searchError}
        onChange={onQueryChange}
        onSubmit={onSearch}
      />
      {submitted && filtered.length === 0 && searchError === "" && (
        <p className="mt-4 text-slate-600">Ничего не найдено</p>
      )}
      {submitted && filtered.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
      {!submitted && (
        <p className="mt-4 text-slate-600">Введите название товара</p>
      )}
    </div>
  )
}
