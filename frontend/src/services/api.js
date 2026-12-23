import axios from 'axios'

const backend = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5566').trim().replace(/\/+$/, '')
const api = axios.create({ baseURL: backend + '/api' })

// The password is sent once at sign-in. Further requests use a temporary session ID.
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('jobtrackSession')
  if (token && !config.auth) config.headers['X-Auth-Token'] = token
  return config
})

api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401 && error.config.headers['X-Auth-Token'] === sessionStorage.getItem('jobtrackSession')) {
    sessionStorage.removeItem('jobtrackSession')
    window.dispatchEvent(new Event('jobtrack:expired'))
  }
  return Promise.reject(error)
})

export default api
