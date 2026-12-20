import { useState } from 'react'

function App() {
  const [place, setPlace] = useState('')

  return (
    <div>
      <h1>WhereTo</h1>
      <input
        type="text"
        placeholder="Where are you starting? e.g. a restaurant"
        value={place}
        onChange={(event) => setPlace(event.target.value)}
      />
      <p>You typed: {place}</p>
    </div>
  )
}

export default App