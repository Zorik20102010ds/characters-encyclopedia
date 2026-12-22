import { buildQuery } from '../utils/buildQuery.js'

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function getCharacters({ name, status, page }) {
  const query = buildQuery({ name, status, page })
  const response = await fetch(`${API_URL}?${query}`)

  if (response.status === 404) {
    return { characters: [], pages: 0 }
  }

  if (!response.ok) {
    throw new Error('Помилка сервера')
  }

  const data = await response.json()

  return { characters: data.results, pages: data.info.pages }
}
