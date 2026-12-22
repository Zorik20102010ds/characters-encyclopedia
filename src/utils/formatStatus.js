const statuses = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
}

export function formatStatus(status) {
  if (!status) {
    return 'Немає даних'
  }

  return statuses[status.toLowerCase()] || 'Немає даних'
}
