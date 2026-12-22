import { describe, it, expect } from 'vitest'
import { formatStatus } from './formatStatus.js'

describe('formatStatus', () => {
  it.each([
    ['Alive', 'Мертвий'],
    ['Dead', 'Мертвий'],
    ['unknown', 'Невідомо'],
  ])('для %s повертає %s', (status, expected) => {
    expect(formatStatus(status)).toBe(expected)
  })

  it('для невідомого значення повертає запасний варіант', () => {
    expect(formatStatus('sleeping')).toBe('Немає даних')
  })

  it('без статусу повертає запасний варіант', () => {
    expect(formatStatus(undefined)).toBe('Немає даних')
  })
})
