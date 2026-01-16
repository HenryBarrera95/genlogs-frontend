import { jest } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { setupAppMocks } from './test-utils/mockAppHooks'

jest.unstable_mockModule('./hooks/useCarriers', () => ({
  __esModule: true,
  default: jest.fn(),
}))
jest.unstable_mockModule('./hooks/useDirections', () => ({
  __esModule: true,
  default: jest.fn(),
}))
jest.unstable_mockModule('./hooks/usePlacesAutocomplete', () => ({
  __esModule: true,
  default: jest.fn(),
}))
jest.unstable_mockModule('@react-google-maps/api', () => ({
  useJsApiLoader: jest.fn(),
}))
jest.unstable_mockModule('./components/SearchForm', () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="search-form" />),
}))
jest.unstable_mockModule('./components/MapSection', () => ({
  __esModule: true,
  default: () => <div data-testid="map-section" />,
}))
jest.unstable_mockModule('./components/CarriersList', () => ({
  __esModule: true,
  default: () => <div data-testid="carriers-list" />,
}))

const { default: App } = await import('./App')
const { default: useCarriers } = await import('./hooks/useCarriers')
const { default: useDirections } = await import('./hooks/useDirections')
const { default: usePlacesAutocomplete } = await import('./hooks/usePlacesAutocomplete')
const { useJsApiLoader } = await import('@react-google-maps/api')
const { default: SearchForm } = await import('./components/SearchForm')

describe('App', () => {
  beforeEach(() => {
    setupAppMocks({
      useCarriers,
      useDirections,
      usePlacesAutocomplete,
      useJsApiLoader,
    })
  })

  it('renders the main layout and passes props to SearchForm', () => {
    render(<App />)

    expect(screen.getByText('Route portal')).toBeInTheDocument()
    expect(screen.getByTestId('search-form')).toBeInTheDocument()
    expect(screen.getByTestId('map-section')).toBeInTheDocument()
    expect(screen.getByTestId('carriers-list')).toBeInTheDocument()
    expect(
      screen.getByText('Missing VITE_GOOGLE_API_KEY in .env.')
    ).toBeInTheDocument()

    expect(SearchForm.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        isLoaded: true,
        fromValue: '',
        toValue: '',
      })
    )
  })
})
