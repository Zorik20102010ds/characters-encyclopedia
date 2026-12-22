import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import CharacterList from './CharacterList.jsx'

describe('<CharacterList />', () => {
  it('показує повідомлення коли список порожній', () => {
    render(<CharacterList characters={[]} />)

    expect(screen.getByText('Нічого не знайдено')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})
