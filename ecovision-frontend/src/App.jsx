import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Community from './pages/Community'
import Pickups from './pages/Pickups'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Navbar fixed at top */}
      <Navbar />

      {/* Main content stretches to fill remaining space */}
      <main className="flex-1 w-full p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/community" element={<Community />} />
          <Route path="/pickups" element={<Pickups />} />
        </Routes>
      </main>
    </div>
  )
}
