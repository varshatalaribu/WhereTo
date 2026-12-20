import { useState } from 'react'
import MapView from './MapView'

function App() {
  const [place, setPlace] = useState('')
  const [center, setCenter] = useState([40.758, -73.9855])
  const [placeName, setPlaceName] = useState('Boston Common')

  async function handleSearch() {
    const key = import.meta.env.VITE_GEOAPIFY_KEY
    const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(place)}&limit=1&apiKey=${key}`

    const response = await fetch(url)
    const data = await response.json()

    console.log(data)

    const result = data.features[0]
    if (!result) {
      alert('No place found, try another search')
      return
    }

    setCenter([result.properties.lat, result.properties.lon])
    setPlaceName(result.properties.formatted)
  }

  return (
    <div>
      <h1>WhereTo</h1>
      <input
        type="text"
        placeholder="Where are you starting? e.g. a restaurant"
        value={place}
        onChange={(event) => setPlace(event.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <p>You typed: {place}</p>
      <MapView center={center} placeName={placeName} />
    </div>
  )
}

export default App
