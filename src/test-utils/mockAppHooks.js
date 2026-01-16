import { jest } from '@jest/globals'

export const setupAppMocks = ({
  useCarriers,
  useDirections,
  usePlacesAutocomplete,
  useJsApiLoader,
}) => {
  useCarriers.mockReturnValue({
    carriers: [],
    error: '',
    loadCarriers: jest.fn().mockResolvedValue(true),
  })
  useDirections.mockReturnValue({
    directions: null,
    calculateDirections: jest.fn(),
  })
  usePlacesAutocomplete.mockReturnValue({
    onLoad: jest.fn(),
    onPlaceChanged: jest.fn(),
  })
  useJsApiLoader.mockReturnValue({ isLoaded: true, loadError: null })
}
