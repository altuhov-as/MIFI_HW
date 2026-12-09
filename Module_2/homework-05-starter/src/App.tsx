import { useState, useEffect, type FormEvent } from "react"
import { Routes, Route } from "react-router-dom"
import type { Product } from "./types"
import Navigation from "./components/Navigation"
import RequestState from "./components/RequestState"
import CatalogPage from "./pages/CatalogPage"
import FavoritesPage from "./pages/FavoritesPage"
import ProductPage from "./pages/ProductPage"
import NotFoundPage from "./pages/NotFoundPage"

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [query, setQuery] = useState("")
  const [searchError, setSearchError] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

  useEffect(() => {
    async function loadProducts() {
      setStatus("loading")

      try {
        // const response = await fetch("/data/products-fallback.json") // для отладки
        const response = await fetch("https://dummyjson.com/products?limit=30")
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        setProducts(data.products)
        setStatus("ready")
      } catch {
        setStatus("error")
      }
    }

    void loadProducts()
  }, [])

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = query.trim()

    if (trimmed.length === 0) {
      setSearchError("Введите название товара")
      return
    }

    if (trimmed.length === 1) {
      setSearchError("Введите минимум 2 символа")
      return
    }

    setSearchError("")
    setSubmitted(true)
  }

  function handleQueryChange(value: string) {
    setQuery(value)

    if (submitted) {
      const trimmed = value.trim()
      if (trimmed.length === 0) {
        setSearchError("Введите название товара")
      } else if (trimmed.length === 1) {
        setSearchError("Введите минимум 2 символа")
      } else {
        setSearchError("")
      }
    }
  }

  function handleToggleFavorite(id: number) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    )
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>
      <Navigation favoriteCount={favorites.length} />
      <Routes>
        <Route
          path="/"
          element={
            <CatalogPage
              products={products}
              status={status}
              query={query}
              searchError={searchError}
              submitted={submitted}
              onQueryChange={handleQueryChange}
              onSearch={handleSearch}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <FavoritesPage
              products={products}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductPage
              products={products}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}
