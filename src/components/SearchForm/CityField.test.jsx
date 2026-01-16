import { jest } from '@jest/globals'
import { render, screen } from '@testing-library/react'

jest.unstable_mockModule('@react-google-maps/api', () => ({
  Autocomplete: ({ children }) => <div data-testid="autocomplete">{children}</div>,
}))

const { default: CityField } = await import('./CityField')

describe('CityField', () => {
  const baseProps = {
    label: 'From (city)',
    value: '',
    onChange: jest.fn(),
    placeholder: 'e.g. Buenos Aires',
    autocomplete: { onLoad: jest.fn(), onPlaceChanged: jest.fn() },
  }

  it('wraps input with Autocomplete when loaded', () => {
    render(<CityField {...baseProps} isLoaded />)

    expect(screen.getByTestId('autocomplete')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('e.g. Buenos Aires')).toBeInTheDocument()
  })

  it('renders input without Autocomplete when not loaded', () => {
    render(<CityField {...baseProps} isLoaded={false} />)

    expect(screen.queryByTestId('autocomplete')).toBeNull()
    expect(screen.getByPlaceholderText('e.g. Buenos Aires')).toBeInTheDocument()
  })
})
