import { getPageRange } from '../utils/getPageRange.js'

export default function Pagination({ page, pages, onPageChange }) {
  const { start, end, isFirst, isLast } = getPageRange(page, pages)

  const numbers = []
  for (let i = start; i <= end; i++) {
    numbers.push(i)
  }

  return (
    <nav className="pagination" aria-label="Сторінки">
      <button disabled={isFirst} onClick={() => onPageChange(page - 1)}>
        Назад
      </button>

      {numbers.map((number) => (
        <button
          key={number}
          className={number === page ? 'active' : ''}
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onPageChange(number)}
        >
          {number}
        </button>
      ))}

      <button disabled={isLast} onClick={() => onPageChange(page + 1)}>
        Вперед
      </button>
    </nav>
  )
}
