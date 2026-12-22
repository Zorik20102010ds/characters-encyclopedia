import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'
import { getCharacters } from './api/characters.js'

vi.mock('./api/characters.js')

const rick = { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.jpeg' }
const morty = { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: 'morty.jpeg' }
const adjudicator = {
  id: 8,
  name: 'Adjudicator Rick',
  status: 'Dead',
  species: 'Human',
  image: 'adjudicator.jpeg',
}

describe('<App />', () => {
  beforeEach(() => {
    getCharacters.mockReset()
    getCharacters.mockResolvedValue({ characters: [rick, morty], pages: 3 })
  })

  it('показує завантаження, а потім картки', async () => {
    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження...')

    const cards = await screen.findAllByRole('article')

    expect(cards).toHaveLength(2)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it("шукає персонажа за ім'ям", async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(screen.getByRole('textbox', { name: "Ім'я" }), 'rick')
    expect(getCharacters).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Знайти' }))
    await screen.findAllByRole('article')

    expect(getCharacters).toHaveBeenLastCalledWith({ name: 'rick', status: '', page: 1 })
  })

  it('оновлює список після зміни фільтра', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    getCharacters.mockResolvedValue({ characters: [adjudicator], pages: 1 })
    await user.selectOptions(screen.getByRole('combobox', { name: 'Статус' }), 'dead')

    expect(await screen.findByRole('heading', { name: 'Adjudicator Rick' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Morty Smith' })).not.toBeInTheDocument()
    expect(getCharacters).toHaveBeenLastCalledWith({ name: '', status: 'dead', page: 1 })
  })

  it('переходить на наступну сторінку', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(await screen.findByRole('button', { name: 'Назад' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Вперед' }))

    expect(await screen.findByRole('button', { name: 'Назад' })).toBeEnabled()
    expect(getCharacters).toHaveBeenLastCalledWith({ name: '', status: '', page: 2 })
  })

  it('після нового пошуку повертається на першу сторінку', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'Вперед' }))
    await screen.findAllByRole('article')
    await user.type(screen.getByRole('textbox', { name: "Ім'я" }), 'morty')
    await user.click(screen.getByRole('button', { name: 'Знайти' }))
    await screen.findAllByRole('article')

    expect(getCharacters).toHaveBeenLastCalledWith({ name: 'morty', status: '', page: 1 })
  })

  it('показує повідомлення коли нічого не знайдено', async () => {
    getCharacters.mockResolvedValue({ characters: [], pages: 0 })
    render(<App />)

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Вперед' })).not.toBeInTheDocument()
  })

  it('показує помилку і повторює запит', async () => {
    const user = userEvent.setup()
    getCharacters.mockRejectedValueOnce(new Error('Failed to fetch'))
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Повторити' }))

    expect(await screen.findAllByRole('article')).toHaveLength(2)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(getCharacters).toHaveBeenCalledTimes(2)
  })
})
