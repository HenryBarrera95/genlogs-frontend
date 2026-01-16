import { jest } from '@jest/globals'
import { render, screen } from '@testing-library/react'

jest.unstable_mockModule('@react-google-maps/api', () => ({
  GoogleMap: ({ children }) => <div data-testid="google-map">{children}</div>,
  DirectionsRenderer: () => <div data-testid="directions" />,
}))

const { default: MapSection } = await import('./MapSection')

describe('MapSection', () => {
  it('shows placeholder when map is not loaded', () => {
    render(<MapSection isLoaded={false} directions={null} />)
    expect(screen.getByText('Add your API key to see the map.')).toBeInTheDocument()
  })

  it('renders map when loaded', () => {
    render(<MapSection isLoaded directions={null} />)
    expect(screen.getByTestId('google-map')).toBeInTheDocument()
    expect(screen.queryByTestId('directions')).toBeNull()
  })

  it('renders directions when provided', () => {
    render(<MapSection isLoaded directions={{ routes: [] }} />)
    expect(screen.getByTestId('google-map')).toBeInTheDocument()
    expect(screen.getByTestId('directions')).toBeInTheDocument()
  })
})
