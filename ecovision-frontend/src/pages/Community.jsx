import React, { useEffect, useState } from 'react'
import api from '../api/api'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#34d399', '#60a5fa', '#fbbf24', '#f87171']

export default function Community() {
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    api.get('/community/summary').then(res => setSummary(res.data)).catch(() => {
      setSummary({
        totalPoints: 1200,
        totalCO2: 35,
        wasteBreakdown: [
          { name: 'Plastic', value: 500 },
          { name: 'Glass', value: 200 },
          { name: 'Metal', value: 300 },
          { name: 'Paper', value: 200 }
        ]
      })
    })
  }, [])

  if (!summary) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-green-50">
        <p className="text-green-700 font-semibold text-lg animate-pulse">Loading community data...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-extrabold text-green-800 mb-10 text-center drop-shadow-sm">
          🌍 Community Impact Dashboard
        </h2>

    
        <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white/90 border border-green-200 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="font-semibold text-green-700">Total Eco-Points</h3>
            <p className="text-3xl font-bold text-green-900 mt-2">{summary.totalPoints}</p>
            <p className="text-sm text-gray-500 mt-1">Collective efforts of our eco-community ♻️</p>
          </div>
          <div className="p-6 bg-white/90 border border-green-200 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="font-semibold text-green-700">Total CO₂ Saved</h3>
            <p className="text-3xl font-bold text-green-900 mt-2">{summary.totalCO2} kg</p>
            <p className="text-sm text-gray-500 mt-1">Together we’re making the planet cleaner 🌱</p>
          </div>
        </div>

        <div className="bg-white/90 border border-green-200 rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold text-green-700 mb-6">Waste Breakdown</h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={summary.wasteBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%" cy="50%"
                  outerRadius={140}
                  fill="#10b981"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {summary.wasteBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  )
}
