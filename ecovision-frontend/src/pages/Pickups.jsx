import React, { useState } from 'react'
import api from '../api/api'

export default function Pickups() {
  const [form, setForm] = useState({ address: '', type: '', date: '' })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/pickups', form)
      setMessage(' Pickup scheduled successfully! 🎉')
      setForm({ address: '', type: '', date: '' })
    } catch {
      setMessage(' Error scheduling pickup. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        
       
        <h2 className="text-4xl font-extrabold text-green-800 mb-8 text-center drop-shadow-sm">
          🚛 Schedule a Pickup
        </h2>

       
<form
  onSubmit={handleSubmit}
  className="bg-white/90 border border-green-200 rounded-2xl shadow-lg p-8 space-y-6"
>
  
  <div>
    <label className="block text-green-700 font-medium mb-1">Your Address</label>
    <input
      type="text"
      name="address"
      placeholder="Enter your address"
      value={form.address}
      onChange={handleChange}
      className="w-full p-3 border border-green-300 rounded-lg 
                 focus:ring-2 focus:ring-green-500 outline-none 
                 text-black placeholder-gray-500 bg-white"
      required
    />
  </div>

  
  <div>
    <label className="block text-green-700 font-medium mb-1">Waste Type</label>
    <select
      name="type"
      value={form.type}
      onChange={handleChange}
      className="w-full p-3 border border-green-300 rounded-lg 
                 focus:ring-2 focus:ring-green-500 outline-none 
                 text-black bg-white"
      required
    >
      <option value="">Select waste type</option>
      <option value="plastic">Plastic</option>
      <option value="glass">Glass</option>
      <option value="metal">Metal</option>
      <option value="paper">Paper</option>
    </select>
  </div>

 
  <div>
    <label className="block text-green-700 font-medium mb-1">Pickup Date</label>
    <input
      type="date"
      name="date"
      value={form.date}
      onChange={handleChange}
      className="w-full p-3 border border-green-300 rounded-lg 
                 focus:ring-2 focus:ring-green-500 outline-none 
                 text-black bg-white"
      required
    />
  </div>

  
  <button
    type="submit"
    className="w-full py-3 bg-green-600 hover:bg-green-700 
               text-white font-semibold rounded-xl shadow-md transition"
  >
    Confirm Pickup
  </button>
</form>
        
        {message && (
          <div className="mt-6 text-center font-medium text-lg text-green-800 bg-green-100 border border-green-300 p-4 rounded-lg shadow">
            {message}
          </div>
        )}
      </div>
    </div>
  )
}
