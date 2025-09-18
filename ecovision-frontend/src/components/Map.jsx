import React from 'react'
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'

const containerStyle = {
  width: '100%',
  height: '320px',
  borderRadius: '0.75rem', 
  overflow: 'hidden'
}

export default function Map({
  center = { lat: 28.6139, lng: 77.2090 },
  markers = []
}) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  })

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-80 bg-green-50 border border-green-200 rounded-xl shadow-md">
        <p className="text-green-700 font-medium animate-pulse">Loading map…</p>
      </div>
    )
  }

  return (
    <div className="border border-green-200 rounded-xl shadow-lg overflow-hidden">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
          styles: [
            {
              featureType: 'poi',
              stylers: [{ visibility: 'off' }] 
            },
            {
              featureType: 'road',
              elementType: 'geometry',
              stylers: [{ color: '#d9f99d' }] 
            },
            {
              featureType: 'water',
              stylers: [{ color: '#bfdbfe' }] 
            },
            {
              featureType: 'landscape',
              stylers: [{ color: '#ecfdf5' }] 
            }
          ]
        }}
      >
        {markers.map((m, idx) => (
          <Marker key={idx} position={{ lat: m.lat, lng: m.lng }} />
        ))}
      </GoogleMap>
    </div>
  )
}
