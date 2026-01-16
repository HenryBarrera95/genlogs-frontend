import { jest } from '@jest/globals'
import { renderHook, act } from '@testing-library/react'

jest.unstable_mockModule('../services/carriers', () => ({
  fetchCarriers: jest.fn(),
}))

const { fetchCarriers } = await import('../services/carriers')
const { default: useCarriers } = await import('./useCarriers')

describe('useCarriers', () => {
  afterEach(() => {
    fetchCarriers.mockReset()
  })

  it('loads carriers on success', async () => {
    const mockCarriers = [{ name: 'Carrier A', trucksPerDay: 3 }]
    fetchCarriers.mockResolvedValue(mockCarriers)

    const { result } = renderHook(() => useCarriers())
    let ok = false

    await act(async () => {
      ok = await result.current.loadCarriers({ from: 'A', to: 'B' })
    })

    expect(ok).toBe(true)
    expect(result.current.carriers).toEqual(mockCarriers)
    expect(result.current.error).toBe('')
  })

  it('sets error on failure', async () => {
    fetchCarriers.mockRejectedValue(new Error('Backend down'))

    const { result } = renderHook(() => useCarriers())
    let ok = true

    await act(async () => {
      ok = await result.current.loadCarriers({ from: 'A', to: 'B' })
    })

    expect(ok).toBe(false)
    expect(result.current.carriers).toEqual([])
    expect(result.current.error).toBe('Backend down')
  })
})
