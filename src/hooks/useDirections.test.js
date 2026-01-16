import { jest } from '@jest/globals'
import { renderHook, act } from '@testing-library/react'
import useDirections from './useDirections'

const originalGoogle = global.window?.google

const createGoogleMock = (routeImpl) => ({
  maps: {
    DirectionsService: function DirectionsService() {
      return { route: routeImpl }
    },
    TravelMode: { DRIVING: 'DRIVING' },
  },
})

describe('useDirections', () => {
  afterEach(() => {
    if (originalGoogle) {
      global.window.google = originalGoogle
    } else {
      delete global.window.google
    }
  })

  it('sets directions when service returns OK', () => {
    const routeMock = jest.fn((options, callback) => {
      callback({ routes: ['alt-1'] }, 'OK')
    })
    global.window.google = createGoogleMock(routeMock)

    const { result } = renderHook(() => useDirections())

    act(() => {
      result.current.calculateDirections('Bogota', 'Medellin')
    })

    expect(routeMock).toHaveBeenCalledWith(
      expect.objectContaining({
        origin: 'Bogota',
        destination: 'Medellin',
        travelMode: 'DRIVING',
        provideRouteAlternatives: true,
      }),
      expect.any(Function)
    )
    expect(result.current.directions).toEqual({ routes: ['alt-1'] })
  })

  it('throws when Google Maps is not ready', () => {
    delete global.window.google
    const { result } = renderHook(() => useDirections())

    expect(() => result.current.calculateDirections('A', 'B')).toThrow(
      'Google Maps no está listo.'
    )
  })
})
