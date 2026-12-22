import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import CharacterCard from './CharacterCard.jsx'

describe('<CharacterCard />', () => {
  it("показує фото, ім'я, статус і вид", () => {
    const character = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      image: 'rick.jpeg',
    }
    render(<CharacterCard character={character} />)

    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute('src', 'rick.jpeg')
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument()
    expect(screen.getByText('Статус: Живий')).toBeInTheDocument()
    expect(screen.getByText('Вид: Human')).toBeInTheDocument()
  })
})
