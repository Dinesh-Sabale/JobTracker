import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const credentials = localStorage.getItem('jobtrackCredentials')
    if (!credentials) { setLoading(false); return }
    api.get('/auth/me').then(response => setUser(response.data))
      .catch(() => localStorage.removeItem('jobtrackCredentials'))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const credentials = btoa(`${email.trim().toLowerCase()}:${password}`)
    localStorage.setItem('jobtrackCredentials', credentials)
    try {
      const response = await api.get('/auth/me')
      setUser(response.data)
    } catch (error) {
      localStorage.removeItem('jobtrackCredentials')
      throw error
    }
  }

  const register = async (name, email, password) => {
    await api.post('/auth/register', { name, email, password })
    await login(email, password)
  }

  const logout = () => {
    localStorage.removeItem('jobtrackCredentials')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>
    {children}
  </AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
