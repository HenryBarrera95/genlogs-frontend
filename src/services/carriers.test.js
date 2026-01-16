import { jest } from '@jest/globals'
import { fetchCarriers } from './carriers'

describe('fetchCarriers', () => {
  const originalFetch = global.fetch

  afterEach(() => {
    global.fetch = originalFetch
  })

  it('returns carriers from backend response', async () => {
    const mockCarriers = [{ name: 'Carrier A', trucksPerDay: 3 }]
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ carriers: mockCarriers }),
    })

    global.fetch = fetchMock

    const result = await fetchCarriers({ from: 'New York', to: 'Washington DC' })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(result).toEqual(mockCarriers)
  })

  it('throws when backend responds with error', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: false })
    global.fetch = fetchMock

    await expect(
      fetchCarriers({ from: 'X', to: 'Y' })
    ).rejects.toThrow('Backend request failed')
  })
})
