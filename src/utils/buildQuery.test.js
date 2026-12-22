import { describe, it, expect } from 'vitest'
import { buildQuery } from './buildQuery.js'

describe('buildQuery', () => {
  it('формує рядок з усіх параметрів', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      'name=rick&status=alive&page=2',
    )
  })

  it('пропускає порожні параметри', () => {
    expect(buildQuery({ name: '', status: '', page: 1 })).toBe('page=1')
  })

  it('кодує спецсимволи', () => {
    expect(buildQuery({ name: 'a&b=c', status: '', page: 1 })).toBe('name=a%26b%3Dc&page=1')
  })
})
