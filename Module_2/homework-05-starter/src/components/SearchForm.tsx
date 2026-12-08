import { type ChangeEvent, type FormEvent } from "react"

interface SearchFormProps {
  value: string
  error: string
  onChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export default function SearchForm({ value, error, onChange, onSubmit }: SearchFormProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value)
  }

  return (
    <form onSubmit={onSubmit} className="mb-6">
      <label>
        Поиск
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Введите название товара"
        />
      </label>
      {error && <p className="text-red-600">{error}</p>}
    </form>
  )
}
