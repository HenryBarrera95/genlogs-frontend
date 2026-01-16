import { memo } from 'react'
import { DirectionsRenderer, GoogleMap } from '@react-google-maps/api'
import { MAP_CENTER, MAP_OPTIONS, MAP_ZOOM } from '../config/maps'

function MapSection({ isLoaded, directions }) {
  return (
    <section>
      <h2>Map</h2>
      <div className="map-wrapper">
        {isLoaded && (
          <GoogleMap
            center={MAP_CENTER}
            zoom={MAP_ZOOM}
            mapContainerClassName="map"
            options={MAP_OPTIONS}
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

export default memo(MapSection)
