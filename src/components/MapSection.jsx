import { DirectionsRenderer, GoogleMap } from '@react-google-maps/api'

function MapSection({ isLoaded, directions }) {
  return (
    <section>
      <h2>Map</h2>
      <div className="map-wrapper">
        {isLoaded && (
          <GoogleMap
            center={{ lat: 20, lng: 0 }}
            zoom={2}
            mapContainerClassName="map"
            options={{ mapTypeControl: false, streetViewControl: false }}
          >
            {directions ? <DirectionsRenderer directions={directions} /> : null}
          </GoogleMap>
        )}
        {!isLoaded && (
          <div className="map-placeholder">
            Add your API key to see the map.
          </div>
        )}
      </div>
    </section>
  )
}

export default MapSection
