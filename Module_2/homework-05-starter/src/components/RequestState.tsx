interface RequestStateProps {
  status: "loading" | "error"
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === "loading") {
    return <p className="mt-4 text-slate-600">Загрузка товаров…</p>
  }

  return <p className="mt-4 text-red-600">Не удалось загрузить товары</p>
}
