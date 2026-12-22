export function buildQuery({ name, status, page }) {
  const params = new URLSearchParams()

  if (name) {
    params.append('name', name)
  }
  if (status) {
    params.append('status', status)
  }
  if (page) {
    params.append('page', page)
  }

  return params.toString()
}
