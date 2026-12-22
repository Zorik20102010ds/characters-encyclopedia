import { useState } from 'react'

export default function SearchBar({ status, onSearch, onStatusChange }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(text.trim())
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label>
        Ім'я
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
      </label>

      <button type="submit">Знайти</button>

      <label>
        Статус
        <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="">Усі</option>
          <option value="alive">Живі</option>
          <option value="dead">Мертві</option>
          <option value="unknown">Невідомо</option>
        </select>
      </label>
    </form>
  )
}
