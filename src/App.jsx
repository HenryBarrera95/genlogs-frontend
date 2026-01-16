import { useState } from 'react'
import { useJsApiLoader } from '@react-google-maps/api'
import SearchForm from './components/SearchForm'
import MapSection from './components/MapSection'
import CarriersList from './components/CarriersList'
import useCarriers from './hooks/useCarriers'
import useDirections from './hooks/useDirections'
import usePlacesAutocomplete from './hooks/usePlacesAutocomplete'
import { GOOGLE_MAPS_LIBRARIES } from './config/maps'
import './App.css'

const GOOGLE_MAPS_API_KEY = import.meta.env?.VITE_GOOGLE_API_KEY

function App() {
  const [fromValue, setFromValue] = useState('')
  const [toValue, setToValue] = useState('')
  const [formError, setFormError] = useState('')
  const { carriers, error: carriersError, loadCarriers } = useCarriers()
  const { directions, calculateDirections } = useDirections()

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY || '',
    libraries: GOOGLE_MAPS_LIBRARIES,
  })

  const mapsError = !GOOGLE_MAPS_API_KEY
    ? 'Missing VITE_GOOGLE_API_KEY in .env.'
    : loadError
      ? 'Unable to load Google Maps.'
      : ''
  const visibleError = formError || carriersError || mapsError

  const fromAutocomplete = usePlacesAutocomplete(setFromValue)
  const toAutocomplete = usePlacesAutocomplete(setToValue)

  const handleSearch = async (event) => {
    event.preventDefault()
    setFormError('')

    if (!fromValue.trim() || !toValue.trim()) {
      setFormError('Fill in origin and destination cities.')
      return
    }

    const carriersLoaded = await loadCarriers({
      from: fromValue.trim(),
      to: toValue.trim(),
    })

    if (carriersLoaded && isLoaded) {
      calculateDirections(fromValue.trim(), toValue.trim())
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <img src="/carriers.svg" alt="carrierPath" className="app-logo" />
        <h1>Route portal</h1>
      </header>

      <SearchForm
        isLoaded={isLoaded}
        fromValue={fromValue}
        toValue={toValue}
        onFromChange={setFromValue}
        onToChange={setToValue}
        onSubmit={handleSearch}
        fromAutocomplete={fromAutocomplete}
        toAutocomplete={toAutocomplete}
      />

      {visibleError ? <div className="alert">{visibleError}</div> : null}

      <MapSection isLoaded={isLoaded} directions={directions} />
      <CarriersList carriers={carriers} />
    </div>
  )
}

export default App
