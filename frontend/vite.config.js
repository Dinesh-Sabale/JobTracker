import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { VITE_BACKEND_URL } = loadEnv(mode, process.cwd())
  if (process.env.VERCEL || VITE_BACKEND_URL) {
    const url = VITE_BACKEND_URL?.trim().replace(/\/+$/, '')
    if (!url || new URL(url).origin !== url || (process.env.VERCEL && !url.startsWith('https://'))) {
      throw new Error('Set VITE_BACKEND_URL to the public Render URL, like https://your-api.onrender.com without /api')
    }
  }
  return { plugins: [react()], server: { port: 5173 } }
})
