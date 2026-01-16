import { render, screen } from '@testing-library/react'
import CarriersList from './CarriersList'

describe('CarriersList', () => {
  it('shows helper message when list is empty', () => {
    render(<CarriersList carriers={[]} />)
    expect(screen.getByText('Run a search to see results.')).toBeInTheDocument()
  })

  it('renders carriers when provided', () => {
    const carriers = [
      { name: 'Carrier A', trucksPerDay: 2 },
      { name: 'Carrier B', trucksPerDay: 4 },
    ]

    render(<CarriersList carriers={carriers} />)

    expect(screen.getByText('Carrier A')).toBeInTheDocument()
    expect(screen.getByText('Trucks/day: 2')).toBeInTheDocument()
    expect(screen.getByText('Carrier B')).toBeInTheDocument()
    expect(screen.getByText('Trucks/day: 4')).toBeInTheDocument()
  })
})
