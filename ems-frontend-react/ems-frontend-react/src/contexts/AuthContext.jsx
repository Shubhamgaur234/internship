import { createContext, useEffect, useState } from 'react'
import api from '../api/axios.js'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Function to validate token with backend
  const validateToken = async (token) => {
    try {
      const response = await api.get('/auth/validate', {
        headers: { Authorization: `Bearer ${token}` }
      })
      return response.data
    } catch (error) {
      return null
    }
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check for stored token
        const token = localStorage.getItem('token') || sessionStorage.getItem('token')
        
        if (token) {
          // Validate token with backend
          const userData = await validateToken(token)
          if (userData) {
            setUser(userData)
          } else {
            // Token is invalid, clear storage
            localStorage.clear()
            sessionStorage.clear()
            setUser(null)
          }
        } else {
          setUser(null)
        }
      } catch (error) {
        console.error('Auth check error:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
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
      const token = localStorage.getItem('token') || sessionStorage.getItem('token')
      if (token) {
        await api.post(
          '/auth/logout',
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        )
      }
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      localStorage.clear()
      sessionStorage.clear()
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
