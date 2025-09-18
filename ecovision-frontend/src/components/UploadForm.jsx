import React, { useState } from 'react'
import api from '../api/api'

export default function UploadForm({ onResult }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFile = (e) => {
    const f = e.target.files[0]
    if (!f) return
    if (!f.type.startsWith('image/')) {
      setError(' Please upload a valid image file')
      return
    }
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError(' Choose an image first')
      return
    }
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('image', file)
      const res = await api.post('/classify', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onResult(res.data)
    } catch (err) {
      console.error(err)
      setError(' Server error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white/90 border border-green-200 rounded-2xl shadow-lg p-6"
    >
      <label className="block">
        <span className="text-green-700 font-medium">Choose a waste image</span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="mt-2 block w-full text-sm text-gray-700
                     file:mr-4 file:py-2 file:px-4
                     file:rounded-full file:border-0
                     file:text-sm file:font-semibold
                     file:bg-green-100 file:text-green-700
                     hover:file:bg-green-200 cursor-pointer"
        />
      </label>

      {preview && (
        <div className="flex justify-center">
          <img
            src={preview}
            alt="preview"
            className="w-52 h-52 object-contain border-2 border-green-300 rounded-xl shadow-md"
          />
        </div>
      )}

 
      {error && (
        <p className="text-red-600 font-medium text-center">{error}</p>
      )}

  
      <button
        type="submit"
        className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md transition disabled:opacity-60"
        disabled={loading}
      >
        {loading ? '⏳ Classifying...' : 'Upload & Classify'}
      </button>
    </form>
  )
}
