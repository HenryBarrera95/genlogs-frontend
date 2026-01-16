import { jest } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'

jest.unstable_mockModule('@react-google-maps/api', () => ({
  Autocomplete: ({ children }) => <div data-testid="autocomplete">{children}</div>,
}))

const { default: SearchForm } = await import('./index')

describe('SearchForm', () => {
  it('calls change handlers for from/to inputs', () => {
    const onFromChange = jest.fn()
    const onToChange = jest.fn()

    render(
      <SearchForm
        isLoaded
        fromValue=""
        toValue=""
        onFromChange={onFromChange}
        onToChange={onToChange}
        onSubmit={jest.fn()}
        fromAutocomplete={{ onLoad: jest.fn(), onPlaceChanged: jest.fn() }}
        toAutocomplete={{ onLoad: jest.fn(), onPlaceChanged: jest.fn() }}
      />
    )

    fireEvent.change(screen.getByPlaceholderText('e.g. Buenos Aires'), {
      target: { value: 'Bogota' },
    })
    fireEvent.change(screen.getByPlaceholderText('e.g. Santiago'), {
      target: { value: 'Lima' },
    })

    expect(onFromChange).toHaveBeenCalledWith('Bogota')
    expect(onToChange).toHaveBeenCalledWith('Lima')
  })

  it('submits the form', () => {
    const onSubmit = jest.fn((event) => event.preventDefault())

    render(
      <SearchForm
        isLoaded={false}
        fromValue=""
        toValue=""
        onFromChange={jest.fn()}
        onToChange={jest.fn()}
        onSubmit={onSubmit}
        fromAutocomplete={{ onLoad: jest.fn(), onPlaceChanged: jest.fn() }}
        toAutocomplete={{ onLoad: jest.fn(), onPlaceChanged: jest.fn() }}
      />
    )

    const button = screen.getByRole('button', { name: /search/i })
    fireEvent.submit(button.closest('form'))

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })
})
