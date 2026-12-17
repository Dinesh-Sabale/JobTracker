import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:5566/api' })

api.interceptors.request.use((config) => {
  const credentials = localStorage.getItem('jobtrackCredentials')
  if (credentials) config.headers.Authorization = `Basic ${credentials}`
  return config
})

export default api
