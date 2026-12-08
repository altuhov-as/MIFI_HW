import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import type { Product } from "./types"
import SearchForm from "./components/SearchForm"
import ProductList from "./components/ProductList"
import RequestState from "./components/RequestState"

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [query, setQuery] = useState("")
  const [searchError, setSearchError] = useState("")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    async function loadProducts() {
      setStatus("loading")

      try {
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

  function handleReset() {
    setQuery("")
    setSearchError("")
    setSubmitted(false)
  }

  let filtered: Product[] = products

  if (submitted && searchError === "") {
    const trimmed = query.trim().toLowerCase()
    filtered = products.filter((product) =>
      product.title.toLowerCase().includes(trimmed)
    )
  }

  let message: string | null = null

  if (status === "loading") {
    message = "Загрузка товаров…"
  } else if (status === "error") {
    message = "Не удалось загрузить товары"
  } else if (submitted && filtered.length === 0) {
    message = "Ничего не найдено"
  } else if (!submitted) {
    message = "Введите название товара"
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>
      <SearchForm
        value={query}
        error={searchError}
        onChange={handleQueryChange}
        onSubmit={handleSearch}
      />
      {status === "loading" || status === "error" ? (
        <RequestState status={status} />
      ) : (
        <>
          {message && !submitted && (
            <p className="mt-4 text-slate-600">{message}</p>
          )}
          {submitted && filtered.length === 0 && searchError === "" && (
            <p className="mt-4 text-slate-600">Ничего не найдено</p>
          )}
          {submitted && filtered.length > 0 && (
            <ProductList products={filtered} />
          )}
        </>
      )}
    </main>
  )
}
