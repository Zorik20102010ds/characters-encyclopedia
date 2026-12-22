import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from './SearchBar.jsx'

describe('<SearchBar />', () => {
  it('шукає після натискання Enter', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchBar status="" onSearch={onSearch} onStatusChange={vi.fn()} />)

    await user.type(screen.getByRole('textbox', { name: "Ім'я" }), 'morty{Enter}')

    expect(onSearch).toHaveBeenCalledTimes(1)
    expect(onSearch).toHaveBeenCalledWith('morty')
  })
})
