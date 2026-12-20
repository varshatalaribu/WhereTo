import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

function FlyToCenter({ center }) {
  const map = useMap()

  useEffect(() => {
    map.flyTo(center, 15)
  }, [center, map])

  return null
}

function MapView({ center, placeName }) {
  return (
    <MapContainer
      center={center}
      zoom={15}
      style={{ height: '500px', width: '100%' }}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Marker position={center}>
        <Popup>{placeName}</Popup>
      </Marker>
      <FlyToCenter center={center} />    
    </MapContainer>
  )
}

export default MapView