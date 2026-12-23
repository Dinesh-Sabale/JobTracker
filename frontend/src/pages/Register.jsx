import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BriefcaseBusiness } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true)
    try { await register(form.name, form.email, form.password); navigate('/') }
    catch (err) {
      if (err.response?.status === 409) setError('Email already registered. Try signing in.')
      else if (err.response?.status === 400) setError('Check your name, email address and password.')
      else setError('Could not reach the server. Wait a minute, then try signing in.')
    }
    finally { setBusy(false) }
  }

  return <main className="auth-page">
    <section className="auth-card">
      <div className="brand-mark"><BriefcaseBusiness size={25} /></div>
      <h1>Create your account</h1><p className="muted">Start organizing your job search.</p>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <form onSubmit={submit}>
        <label className="form-label">Full name</label>
        <input className="form-control mb-3" name="name" required value={form.name} onChange={change} placeholder="Your name" />
        <label className="form-label">Email address</label>
        <input className="form-control mb-3" name="email" type="email" required value={form.email} onChange={change} placeholder="you@example.com" />
        <label className="form-label">Password</label>
        <input className="form-control mb-4" name="password" type="password" minLength="6" required value={form.password} onChange={change} placeholder="At least 6 characters" />
        <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Creating account...' : 'Create account'}</button>
      </form>
      <p className="auth-foot">Already registered? <Link to="/login">Sign in</Link></p>
    </section>
  </main>
}
