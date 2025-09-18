import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-green-700 to-green-600 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        
        <h1 className="font-extrabold text-2xl tracking-wide">
          🌱 EcoVision
        </h1>

        <div className="flex space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition font-medium ${
                isActive
                  ? 'text-yellow-300 border-b-2 border-yellow-300 pb-1'
                  : 'text-white hover:text-yellow-200'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `transition font-medium ${
                isActive
                  ? 'text-yellow-300 border-b-2 border-yellow-300 pb-1'
                  : 'text-white hover:text-yellow-200'
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/community"
            className={({ isActive }) =>
              `transition font-medium ${
                isActive
                  ? 'text-yellow-300 border-b-2 border-yellow-300 pb-1'
                  : 'text-white hover:text-yellow-200'
              }`
            }
          >
            Community
          </NavLink>

          <NavLink
            to="/pickups"
            className={({ isActive }) =>
              `transition font-medium ${
                isActive
                  ? 'text-yellow-300 border-b-2 border-yellow-300 pb-1'
                  : 'text-white hover:text-yellow-200'
              }`
            }
          >
            Pickups
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
