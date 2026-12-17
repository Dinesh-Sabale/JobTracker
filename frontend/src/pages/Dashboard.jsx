import { useEffect, useMemo, useState } from 'react'
import { BriefcaseBusiness, Plus, Search, LogOut, Trash2, Pencil, X, LayoutDashboard } from 'lucide-react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const emptyForm = { companyName: '', jobTitle: '', location: '', jobType: 'Full-time', status: 'APPLIED', appliedDate: new Date().toISOString().slice(0, 10), jobLink: '', description: '' }
const statuses = ['APPLIED', 'SHORTLISTED', 'INTERVIEW', 'SELECTED', 'REJECTED']

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [jobs, setJobs] = useState([])
  const [stats, setStats] = useState({})
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const loadData = async () => {
    try {
      const [jobResponse, statsResponse] = await Promise.all([api.get('/jobs'), api.get('/jobs/stats')])
      setJobs(jobResponse.data); setStats(statsResponse.data)
    } catch { setError('Could not load your data. Check that the backend is running.') }
  }
  useEffect(() => { loadData() }, [])

  const filteredJobs = useMemo(() => jobs.filter(job => {
    const matchesSearch = `${job.companyName} ${job.jobTitle} ${job.location || ''}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (filter === 'ALL' || job.status === filter)
  }), [jobs, search, filter])

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setShowForm(true); setError('') }
  const openEdit = job => {
    setForm({ ...job, appliedDate: job.appliedDate || emptyForm.appliedDate })
    setEditingId(job.id); setShowForm(true); setError('')
  }
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  const saveJob = async e => {
    e.preventDefault(); setBusy(true); setError('')
    try {
      if (editingId) await api.put(`/jobs/${editingId}`, form)
      else await api.post('/jobs', form)
      setShowForm(false); setForm(emptyForm); setEditingId(null); await loadData()
    } catch (err) { setError(err.response?.data?.detail || 'Unable to save application. Please check your inputs.') }
    finally { setBusy(false) }
  }

  const deleteJob = async id => {
    if (!window.confirm('Delete this job application?')) return
    try { await api.delete(`/jobs/${id}`); await loadData() }
    catch { setError('Could not delete this application.') }
  }

  const cards = [
    ['Total applications', stats.total ?? 0, 'total'],
    ['Applied', stats.applied ?? 0, 'applied'],
    ['Interviews', stats.interview ?? 0, 'interview'],
    ['Selected', stats.selected ?? 0, 'selected']
  ]

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="sidebar-brand"><span className="brand-mark small"><BriefcaseBusiness size={19}/></span><b>JobTrack</b></div>
      <div className="side-link active"><LayoutDashboard size={18}/> Dashboard</div>
      <div className="sidebar-bottom">
        <div className="user-avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
        <div className="user-info"><strong>{user?.name}</strong><small>{user?.email}</small></div>
        <button className="icon-button" title="Log out" onClick={logout}><LogOut size={18}/></button>
      </div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div><span className="eyebrow">WORKSPACE</span><h2>Dashboard</h2></div><button className="btn btn-primary" onClick={openAdd}><Plus size={17}/> Add application</button></header>
      <section className="welcome-row"><div><h3>Good to see you, {user?.name?.split(' ')[0]} 👋</h3><p className="muted">Keep your job search organized and moving forward.</p></div></section>

      {error && <div className="alert alert-warning py-2">{error}</div>}

      <section className="stats-grid">
        {cards.map(([label, value, key]) => <div className={`stat-card ${key}`} key={key}><span>{label}</span><strong>{value}</strong><small>{key === 'total' ? 'Across your job search' : 'Applications'}</small></div>)}
      </section>

      <section className="jobs-panel">
        <div className="panel-heading"><div><h4>Your applications</h4><p className="muted">Manage and monitor your opportunities.</p></div><span className="count-pill">{jobs.length} total</span></div>
        <div className="toolbar">
          <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..." /></div>
          <select className="form-select filter-select" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="ALL">All statuses</option>{statuses.map(status => <option key={status}>{status}</option>)}
          </select>
        </div>

        {filteredJobs.length === 0 ? <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={26}/></div><h5>No applications found</h5><p className="muted">{jobs.length ? 'Try changing your search or filter.' : 'Add your first job application to get started.'}</p>{!jobs.length && <button className="btn btn-primary" onClick={openAdd}><Plus size={17}/> Add application</button>}</div> :
          <div className="table-responsive"><table className="table align-middle job-table"><thead><tr><th>Company / Role</th><th>Location</th><th>Applied date</th><th>Status</th><th className="text-end">Actions</th></tr></thead><tbody>
            {filteredJobs.map(job => <tr key={job.id}><td><strong>{job.companyName}</strong><small>{job.jobTitle}</small></td><td>{job.location || '—'}</td><td>{job.appliedDate || '—'}</td><td><span className={`status-badge ${job.status.toLowerCase()}`}>{job.status.replace('_', ' ')}</span></td><td className="text-end"><button className="icon-button" title="Edit" onClick={() => openEdit(job)}><Pencil size={16}/></button><button className="icon-button danger" title="Delete" onClick={() => deleteJob(job.id)}><Trash2 size={16}/></button></td></tr>)}
          </tbody></table></div>}
      </section>
      <footer className="footer-note">JobTrack · Your career, organized.</footer>
    </main>

    {showForm && <div className="modal-backdrop-custom" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false) }}>
      <section className="job-modal">
        <div className="modal-title"><div><h4>{editingId ? 'Edit application' : 'Add application'}</h4><p className="muted">Enter the details of this opportunity.</p></div><button className="icon-button" onClick={() => setShowForm(false)}><X/></button></div>
        <form onSubmit={saveJob}>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Company name *</label><input className="form-control" name="companyName" required value={form.companyName} onChange={change}/></div>
            <div className="col-md-6"><label className="form-label">Job title *</label><input className="form-control" name="jobTitle" required value={form.jobTitle} onChange={change}/></div>
            <div className="col-md-6"><label className="form-label">Location</label><input className="form-control" name="location" value={form.location || ''} onChange={change} placeholder="Pune / Remote"/></div>
            <div className="col-md-6"><label className="form-label">Job type</label><select className="form-select" name="jobType" value={form.jobType || 'Full-time'} onChange={change}><option>Full-time</option><option>Internship</option><option>Part-time</option><option>Contract</option></select></div>
            <div className="col-md-6"><label className="form-label">Status</label><select className="form-select" name="status" value={form.status} onChange={change}>{statuses.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}</select></div>
            <div className="col-md-6"><label className="form-label">Applied date</label><input className="form-control" type="date" name="appliedDate" value={form.appliedDate || ''} onChange={change}/></div>
            <div className="col-12"><label className="form-label">Job link</label><input className="form-control" name="jobLink" value={form.jobLink || ''} onChange={change} placeholder="https://..."/></div>
            <div className="col-12"><label className="form-label">Notes</label><textarea className="form-control" rows="3" name="description" value={form.description || ''} onChange={change}/></div>
          </div>
          <div className="modal-actions"><button type="button" className="btn btn-light" onClick={() => setShowForm(false)}>Cancel</button><button className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : editingId ? 'Save changes' : 'Add application'}</button></div>
        </form>
      </section>
    </div>}
  </div>
}
