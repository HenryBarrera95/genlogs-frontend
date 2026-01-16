import { jest } from '@jest/globals'
import { renderHook, act } from '@testing-library/react'
import usePlacesAutocomplete from './usePlacesAutocomplete'

describe('usePlacesAutocomplete', () => {
  it('uses formatted_address when available', () => {
    const onSelect = jest.fn()
    const autocomplete = {
      getPlace: () => ({ formatted_address: 'Buenos Aires, AR' }),
    }

    const { result } = renderHook(() => usePlacesAutocomplete(onSelect))

    act(() => {
      result.current.onLoad(autocomplete)
      result.current.onPlaceChanged()
    })

    expect(onSelect).toHaveBeenCalledWith('Buenos Aires, AR')
  })

  it('falls back to name when formatted_address is missing', () => {
    const onSelect = jest.fn()
    const autocomplete = {
      getPlace: () => ({ name: 'Santiago' }),
    }

    const { result } = renderHook(() => usePlacesAutocomplete(onSelect))

    act(() => {
      result.current.onLoad(autocomplete)
      result.current.onPlaceChanged()
    })

    expect(onSelect).toHaveBeenCalledWith('Santiago')
  })

  it('does not call onSelect when place is empty', () => {
    const onSelect = jest.fn()
    const autocomplete = {
      getPlace: () => ({}),
    }

    const { result } = renderHook(() => usePlacesAutocomplete(onSelect))

    act(() => {
      result.current.onLoad(autocomplete)
      result.current.onPlaceChanged()
    })

    expect(onSelect).not.toHaveBeenCalled()
  })
})
