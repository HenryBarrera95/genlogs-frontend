function CarriersList({ carriers }) {
  return (
    <section>
      <h2>Carriers</h2>
      {carriers.length === 0 ? (
        <p className="helper">Run a search to see results.</p>
      ) : (
        <ul className="carriers">
          {carriers.map((carrier) => (
            <li key={carrier.name} className="carrier-card">
              <div>
                <h3>{carrier.name}</h3>
              </div>
              <div>
                <p>Trucks/day: {carrier.trucksPerDay}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CarriersList
