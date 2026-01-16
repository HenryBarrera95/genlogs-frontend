import { useRef } from 'react'

const getPlaceLabel = (place) => place?.formatted_address || place?.name || ''

const usePlacesAutocomplete = (onPlaceSelect) => {
  const autocompleteRef = useRef(null)

  const handleLoad = (autocomplete) => {
    autocompleteRef.current = autocomplete
  }

  const handlePlaceChanged = () => {
    const nextValue = getPlaceLabel(autocompleteRef.current?.getPlace())
    if (nextValue) onPlaceSelect(nextValue)
  }

  return { onLoad: handleLoad, onPlaceChanged: handlePlaceChanged }
}

export default usePlacesAutocomplete
