const API_BASE_URL =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE_URL) ||
  'http://localhost:3001'

export const fetchCarriers = async ({ from, to }) => {
  const params = new URLSearchParams({
    from_city: from,
    to_city: to,
  })

  const response = await fetch(`${API_BASE_URL}/carriers?${params.toString()}`)
  if (!response.ok) {
    throw new Error('Backend request failed')
  }

  const data = await response.json()
  return data.carriers || []
}
