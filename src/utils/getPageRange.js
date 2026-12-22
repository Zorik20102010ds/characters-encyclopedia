export function getPageRange(current, total) {
  const start = Math.max(1, current - 2)
  const end = Math.min(total, current + 2)

  return {
    start,
    end,
    isFirst: current <= 1,
    isLast: current >= total,
  }
}
