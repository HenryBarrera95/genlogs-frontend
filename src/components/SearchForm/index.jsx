import CityField from './CityField'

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
      <CityField
        label="From (city)"
        value={fromValue}
        onChange={onFromChange}
        placeholder="e.g. Buenos Aires"
        isLoaded={isLoaded}
        autocomplete={fromAutocomplete}
      />

      <CityField
        label="To (city)"
        value={toValue}
        onChange={onToChange}
        placeholder="e.g. Santiago"
        isLoaded={isLoaded}
        autocomplete={toAutocomplete}
      />

      <button className="primary" type="submit">
        Search
      </button>
    </form>
  )
}

export default SearchForm
