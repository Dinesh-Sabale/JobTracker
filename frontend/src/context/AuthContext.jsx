import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Remove any saved Basic credentials from older versions.
    localStorage.removeItem('jobtrackCredentials')
    const expire = () => setUser(null)
    window.addEventListener('jobtrack:expired', expire)
    const controller = new AbortController()
    if (sessionStorage.getItem('jobtrackSession')) {
      api.get('/auth/me', { signal: controller.signal })
        .then(response => setUser(response.data))
        .catch(() => setUser(null))
        .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    } else {
      setLoading(false)
    }
    return () => {
      controller.abort()
      window.removeEventListener('jobtrack:expired', expire)
    }
  }, [])

  const login = async (email, password) => {
    const auth = { username: email.trim().toLowerCase(), password }
    const response = await api.get('/auth/me', { auth })
    const token = response.headers['x-auth-token']
    if (!token) throw new Error('Missing session ID')
    sessionStorage.setItem('jobtrackSession', token)
    setUser(response.data)
  }

  const register = async (name, email, password) => {
    await api.post('/auth/register', { name, email, password })
    await login(email, password)
  }

  const logout = () => {
    const token = sessionStorage.getItem('jobtrackSession')
    sessionStorage.removeItem('jobtrackSession')
    setUser(null)
    if (token) api.post('/auth/logout', null, { headers: { 'X-Auth-Token': token } }).catch(() => {})
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>
    {children}
  </AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
