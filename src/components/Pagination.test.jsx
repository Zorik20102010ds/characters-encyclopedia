import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pagination from './Pagination.jsx'

describe('<Pagination />', () => {
  it('на першій сторінці заблокована кнопка Назад', () => {
    render(<Pagination page={1} pages={5} onPageChange={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Вперед' })).toBeEnabled()
  })

  it('на останній сторінці заблокована кнопка Вперед', () => {
    render(<Pagination page={5} pages={5} onPageChange={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Вперед' })).toBeDisabled()
  })

  it('клік по номеру відкриває цю сторінку', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    render(<Pagination page={1} pages={5} onPageChange={onPageChange} />)

    await user.click(screen.getByRole('button', { name: '3' }))

    expect(onPageChange).toHaveBeenCalledWith(3)
  })
})
