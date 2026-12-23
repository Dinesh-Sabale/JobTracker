import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BriefcaseBusiness } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault(); setError(''); setBusy(true)
    try { await login(email, password); navigate('/') }
    catch (err) {
      setError(err.response?.status === 401
        ? 'Invalid email or password. Please try again.'
        : 'Could not reach the server. It may take a minute to start. Please try again.')
    }
    finally { setBusy(false) }
  }

  return <main className="auth-page">
    <section className="auth-card">
      <div className="brand-mark"><BriefcaseBusiness size={25} /></div>
      <h1>Welcome back</h1><p className="muted">Sign in to continue tracking your career.</p>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <form onSubmit={submit}>
        <label className="form-label">Email address</label>
        <input className="form-control mb-3" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
        <label className="form-label">Password</label>
        <input className="form-control mb-4" type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" />
        <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
      </form>
      <p className="auth-foot">New to JobTrack? <Link to="/register">Create an account</Link></p>
    </section>
  </main>
}
