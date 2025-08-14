import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

export default function Navbar() {
  const { user, logout } = useAuth()
  const loc = useLocation()
  const link = (to, label) => (
    <Link to={to} className={`px-3 py-2 rounded-lg ${loc.pathname===to?'bg-gray-200':''}`}>{label}</Link>
  )

  return (
    <nav className="bg-white shadow-sm">
      <div className="container py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-bold text-lg">EMS</Link>
          {user?.role==='admin' && (
            <>
              {link('/employees','Employees')}
              {link('/admin/leaves','All Leaves')}
            </>
          )}
          {user && (
            <>
              {link('/profile','Profile')}
              {link('/leaves','My Leaves')}
              {link('/apply-leave','Apply Leave')}
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-gray-600">{user.email} • {user.role}</span>
              <button className="btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
