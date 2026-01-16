import { useCallback, useState } from 'react'

const useDirections = () => {
  const [directions, setDirections] = useState(null)

  const calculateDirections = useCallback((origin, destination) => {
    if (!window.google?.maps) {
      throw new Error('Google Maps no está listo.')
    }

    const service = new window.google.maps.DirectionsService()
    service.route(
      {
        origin,
        destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
        provideRouteAlternatives: true,
      },
      (result, status) => {
        if (status === 'OK' && result) {
          setDirections(result)
        }
      }
    )
  }, [])

  return { directions, calculateDirections }
}

export default useDirections
