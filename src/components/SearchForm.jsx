import { Autocomplete } from '@react-google-maps/api'

function SearchForm({
  isLoaded,
  fromValue,
  toValue,
  onFromChange,
  onToChange,
  onSubmit,
  fromAutocomplete,
  toAutocomplete,
}) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <label className="field">
        <span>From (city)</span>
        {isLoaded ? (
          <Autocomplete
            onLoad={fromAutocomplete.onLoad}
            onPlaceChanged={fromAutocomplete.onPlaceChanged}
          >
            <input
              value={fromValue}
              onChange={(event) => onFromChange(event.target.value)}
              placeholder="e.g. Buenos Aires"
              type="text"
              autoComplete="off"
            />
          </Autocomplete>
        ) : (
          <input
            value={fromValue}
            onChange={(event) => onFromChange(event.target.value)}
            placeholder="e.g. Buenos Aires"
            type="text"
            autoComplete="off"
          />
        )}
      </label>

      <label className="field">
        <span>To (city)</span>
        {isLoaded ? (
          <Autocomplete
            onLoad={toAutocomplete.onLoad}
            onPlaceChanged={toAutocomplete.onPlaceChanged}
          >
            <input
              value={toValue}
              onChange={(event) => onToChange(event.target.value)}
              placeholder="e.g. Santiago"
              type="text"
              autoComplete="off"
            />
          </Autocomplete>
        ) : (
          <input
            value={toValue}
            onChange={(event) => onToChange(event.target.value)}
            placeholder="e.g. Santiago"
            type="text"
            autoComplete="off"
          />
        )}
      </label>

      <button className="primary" type="submit">
        Search
      </button>
    </form>
  )
}

export default SearchForm
