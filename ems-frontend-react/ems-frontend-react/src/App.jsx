import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Employees from './pages/Employees.jsx'
import EmployeeDetails from './pages/EmployeeDetails.jsx'
import Profile from './pages/Profile.jsx'
import Leaves from './pages/Leaves.jsx'
import ApplyLeave from './pages/ApplyLeave.jsx'
import AdminLeaves from './pages/AdminLeaves.jsx'
import { useAuth } from './hooks/useAuth.js'

function RequireAuth({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/employees" element={
            <RequireAuth roles={['admin']}>
              <Employees />
            </RequireAuth>
          } />
          <Route path="/employees/:id" element={
            <RequireAuth roles={['admin','employee']}>
              <EmployeeDetails />
            </RequireAuth>
          } />
          <Route path="/profile" element={
            <RequireAuth roles={['admin','employee']}>
              <Profile />
            </RequireAuth>
          } />
          <Route path="/leaves" element={
            <RequireAuth roles={['admin','employee']}>
              <Leaves />
            </RequireAuth>
          } />
          <Route path="/apply-leave" element={
            <RequireAuth roles={['admin','employee']}>
              <ApplyLeave />
            </RequireAuth>
          } />
          <Route path="/admin/leaves" element={
            <RequireAuth roles={['admin']}>
              <AdminLeaves />
            </RequireAuth>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

function Home() {
  return (
    <div className="card">
      <h1 className="text-2xl font-semibold mb-2">Employee Management System</h1>
      <p className="text-gray-600">Welcome to the EMS portal. Login to continue.</p>
      <div className="mt-4 space-x-4">
        <Link to="/login" className="btn">Login</Link>
      </div>
    </div>
  )
}
