import { describe, it, expect } from 'vitest'
import { getPageRange } from './getPageRange.js'

describe('getPageRange', () => {
  it('на першій сторінці починає з 1', () => {
    expect(getPageRange(1, 10)).toEqual({ start: 1, end: 3, isFirst: true, isLast: false })
  })

  it('посередині показує по дві сторінки з боків', () => {
    expect(getPageRange(5, 10)).toEqual({ start: 3, end: 7, isFirst: false, isLast: false })
  })

  it('на останній сторінці не виходить за межі', () => {
    expect(getPageRange(10, 10)).toEqual({ start: 8, end: 10, isFirst: false, isLast: true })
  })

  it('працює коли сторінка тільки одна', () => {
    expect(getPageRange(1, 1)).toEqual({ start: 1, end: 1, isFirst: true, isLast: true })
  })
})
