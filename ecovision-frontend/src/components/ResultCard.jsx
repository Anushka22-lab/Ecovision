import React from 'react'

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="p-6 text-center bg-green-50 border-2 border-dashed border-green-300 
                      rounded-xl text-green-700 font-medium shadow-sm">
        📷 No result yet. Upload an image to classify ♻️
      </div>
    )
  }

  const { label, confidence, instructions, centers, ecoImpact, ecoPoints } = result

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-white/90 border border-green-200">
     
      <h3 className="text-2xl font-bold text-green-800 mb-2">
        {label}{' '}
        <span className="ml-2 text-sm text-gray-500">
          ({Math.round(confidence * 100)}% confidence)
        </span>
      </h3>

      <p className="mt-3 text-gray-700 leading-relaxed">{instructions}</p>

      
      {ecoPoints != null && (
        <p className="mt-4 font-semibold text-green-700">
          🌱 Eco-Points earned: <span className="text-green-900">{ecoPoints}</span>
        </p>
      )}

    
      {ecoImpact && (
        <p className="text-sm text-gray-600 mt-1">
          💨 Estimated CO₂ saved: <span className="font-medium">{ecoImpact.co2_saved} kg</span>
        </p>
      )}

      
      {centers?.length > 0 && (
        <div className="mt-5 bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-800 mb-2">📍 Nearby Recycling Centers</h4>
          <ul className="list-disc ml-6 space-y-1 text-gray-700">
            {centers.map((c, i) => (
              <li key={i}>
                <span className="font-medium">{c.name}</span> — {c.address}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
