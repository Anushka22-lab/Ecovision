import React, { useState } from 'react'
import UploadForm from '../components/UploadForm'
import ResultCard from '../components/ResultCard'
import Map from '../components/Map'

export default function Home() {
  const [result, setResult] = useState(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-10 px-6 w-full">
      <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 text-center mb-12 drop-shadow-sm">
        ♻️ EcoVision Waste Classifier
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
      
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-green-200 hover:shadow-2xl transition w-full">
          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Upload Your Waste Image
          </h2>
          <UploadForm onResult={setResult} />
        </div>

      
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-green-200 hover:shadow-2xl transition w-full">
          <h2 className="text-2xl font-bold text-green-700 mb-6">Result</h2>
          <ResultCard result={result} />
          {result?.centers && result.centers.length > 0 && (
            <div className="mt-6 rounded-xl overflow-hidden border border-green-300 shadow-md">
              <Map
                center={{ lat: result.centers[0].lat, lng: result.centers[0].lng }}
                markers={result.centers}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
