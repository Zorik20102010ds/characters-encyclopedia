import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getCharacters } from './characters.js'

describe('getCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('повертає список персонажів', async () => {
    const results = [{ id: 1, name: 'Rick Sanchez' }]
    fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ info: { pages: 3 }, results }),
    })

    const data = await getCharacters({ name: '', status: '', page: 1 })

    expect(data).toEqual({ characters: results, pages: 3 })
  })

  it('викликає fetch з правильним URL', async () => {
    fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ info: { pages: 1 }, results: [] }),
    })

    await getCharacters({ name: 'rick', status: 'alive', page: 2 })

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=rick&status=alive&page=2',
    )
  })

  it('при 404 повертає порожній список', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ error: 'There is nothing here' }),
    })

    const data = await getCharacters({ name: 'qwerty', status: '', page: 1 })

    expect(data).toEqual({ characters: [], pages: 0 })
  })

  it('при 500 кидає помилку', async () => {
    fetch.mockResolvedValue({ ok: false, status: 500 })

    await expect(getCharacters({ page: 1 })).rejects.toThrow('Помилка сервера')
  })

  it('кидає помилку коли немає мережі', async () => {
    fetch.mockRejectedValue(new Error('Failed to fetch'))

    await expect(getCharacters({ page: 1 })).rejects.toThrow('Failed to fetch')
  })
})
