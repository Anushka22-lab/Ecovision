import React, { useEffect, useState } from 'react'
import api from '../api/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [uploads, setUploads] = useState([])

  useEffect(() => {
    api.get('/user/stats').then(res => setStats(res.data)).catch(() => {
      setStats({ ecoPoints: 50, co2Saved: 2.5 })
    })
    api.get('/user/uploads').then(res => setUploads(res.data)).catch(() => {
      setUploads([
        { id: 1, label: 'Plastic Bottle', date: '2025-09-10' },
        { id: 2, label: 'Glass Jar', date: '2025-09-12' }
      ])
    })
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
       
        <h2 className="text-4xl font-extrabold text-green-800 mb-10 text-center drop-shadow-sm">
          🌍 My Eco Dashboard
        </h2>

       
        {stats && (
          <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white/90 border border-green-200 rounded-2xl shadow-lg hover:shadow-xl transition">
              <h3 className="font-semibold text-green-700">Eco-Points</h3>
              <p className="text-3xl font-bold text-green-900 mt-2">{stats.ecoPoints}</p>
              <p className="text-sm text-gray-500 mt-1">Keep earning by recycling ♻️</p>
            </div>
            <div className="p-6 bg-white/90 border border-green-200 rounded-2xl shadow-lg hover:shadow-xl transition">
              <h3 className="font-semibold text-green-700">CO₂ Saved</h3>
              <p className="text-3xl font-bold text-green-900 mt-2">{stats.co2Saved} kg</p>
              <p className="text-sm text-gray-500 mt-1">Your contribution to a cleaner planet 🌱</p>
            </div>
          </div>
        )}

       
        <div className="mb-10 bg-white/90 border border-green-200 rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold text-green-700 mb-4">My Upload History</h3>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            {uploads.map(u => (
              <li key={u.id}>
                <span className="font-medium text-green-800">{u.label}</span> — 
                <span className="text-sm text-gray-500 ml-1">{u.date}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/90 border border-green-200 rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold text-green-700 mb-6">Progress Chart</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={uploads}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                <XAxis dataKey="label" stroke="#065f46" />
                <YAxis stroke="#065f46" />
                <Tooltip cursor={{ fill: '#ecfdf5' }} />
                <Bar dataKey="id" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  )
}
