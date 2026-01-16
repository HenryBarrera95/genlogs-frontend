import { memo } from 'react'
import { DirectionsRenderer, GoogleMap } from '@react-google-maps/api'
import { MAP_CENTER, MAP_OPTIONS, MAP_ZOOM, ROUTE_COLORS } from '../config/maps'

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
            {directions?.routes?.slice(0, 3).map((_, index) => (
              <DirectionsRenderer
                // Google returns best routes first; render up to 3
                key={`route-${index}`}
                directions={directions}
                options={{
                  routeIndex: index,
                  polylineOptions: { strokeColor: ROUTE_COLORS[index] },
                }}
              />
            ))}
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
