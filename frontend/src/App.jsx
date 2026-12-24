import { useState, useEffect } from 'react'
import MapView from './MapView'

function App() {
  const [place, setPlace] = useState('')
  const [selectedPlace, setSelectedPlace] = useState({
    name: 'Boston Common',
    center: [42.355, -71.065],
  })
  const { name: placeName, center } = selectedPlace
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    if (place.trim().length < 3) return

    const timer = setTimeout(async () => {
      const key = import.meta.env.VITE_GEOAPIFY_KEY
      const [lat, lon] = center
      const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(place)}&limit=5&bias=proximity:${lon},${lat}&apiKey=${key}`

      const response = await fetch(url)
      const data = await response.json()
      setSuggestions(data.features || [])
    }, 400)

    return () => clearTimeout(timer)
  }, [place, center])

  async function handleSearch() {
    const key = import.meta.env.VITE_GEOAPIFY_KEY
    const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(place)}&limit=1&apiKey=${key}`

    const response = await fetch(url)
    const data = await response.json()

    const result = data.features[0]
    if (!result) {
      alert('No place found, try another search')
      return
    }

    setSelectedPlace({
      name: result.properties.formatted,
      center: [result.properties.lat, result.properties.lon],
    })

    setSuggestions([])
    setPlace('')
  }

  function handleSelect(item) {
    setSelectedPlace({
      name: item.properties.formatted,
      center: [item.properties.lat, item.properties.lon],
    })
    setSuggestions([])
    setPlace('')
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
            {place.trim().length >= 3 && (
        <ul>
          {suggestions.map((item) => (
            <li key={item.properties.place_id}>
              <button onClick={() => handleSelect(item)}>
                <strong>{item.properties.address_line1}</strong>
                <br />
                {item.properties.address_line2} ({(item.properties.distance / 1000).toFixed(1)} km)
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>Starting from: {placeName}</p>
      <MapView center={center} placeName={placeName} />
    </div>
  )
}

export default App
