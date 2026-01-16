import { Autocomplete } from '@react-google-maps/api'

function CityField({ label, value, onChange, placeholder, isLoaded, autocomplete }) {
  const input = (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      type="text"
      autoComplete="off"
    />
  )

  return (
    <label className="field">
      <span>{label}</span>
      {isLoaded ? (
        <Autocomplete
          onLoad={autocomplete.onLoad}
          onPlaceChanged={autocomplete.onPlaceChanged}
        >
          {input}
        </Autocomplete>
      ) : (
        input
      )}
    </label>
  )
}

export default CityField
