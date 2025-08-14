import { createContext, useEffect, useState } from 'react'
import api from '../api/axios.js'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Attempt to decode a stored payload (minimal: email/role saved separately)
    const email = localStorage.getItem('email') || sessionStorage.getItem('email')
    const role = localStorage.getItem('role') || sessionStorage.getItem('role')
    if (email && role) setUser({ email, role })
    setLoading(false)
  }, [])

  const login = async (email, password, remember) => {
    const res = await api.post('/auth/login', { email, password })
    const storage = remember ? localStorage : sessionStorage
    storage.setItem('token', res.data.token)
    storage.setItem('email', res.data.email)
    storage.setItem('role', res.data.role)
    setUser({ email: res.data.email, role: res.data.role })
    return res.data
  }

  const logout = async () => {
  try {
    const token = localStorage.getItem('token'); // or wherever you store it
    if (token) {
      await api.post(
        '/auth/logout',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
  } catch (err) {
    console.error('Logout error:', err);
  } finally {
    localStorage.clear();
    sessionStorage.clear();
    setUser(null);
  }
};

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
