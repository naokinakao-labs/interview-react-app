import { useMemo, useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import Stats from './components/Stats'
import { SAMPLE_CONTACTS, STATUSES, appTitle } from './constants'
import './App.css'

const TITLE = appTitle(import.meta.env.VITE_APP_ENV)

export default function App() {
  const [contacts, setContacts] = useState(SAMPLE_CONTACTS)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return contacts
      .filter((c) => statusFilter === 'all' || c.status === statusFilter)
      .filter((c) => !q || [c.name, c.company, c.email].some((f) => f?.toLowerCase().includes(q)))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }, [contacts, search, statusFilter])

  const saveContact = (data) => {
    if (data.id) {
      setContacts((cs) => cs.map((c) => (c.id === data.id ? data : c)))
    } else {
      setContacts((cs) => [...cs, { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() }])
    }
    setEditing(null)
  }

  const deleteContact = (contact) => {
    if (confirm(`Delete ${contact.name}?`)) {
      setContacts((cs) => cs.filter((c) => c.id !== contact.id))
    }
  }

  const changeStatus = (id, status) => {
    setContacts((cs) => cs.map((c) => (c.id === id ? { ...c, status } : c)))
  }

  return (
    <main className="app">
      <header className="header">
        <h1>{TITLE}</h1>
        <button className="btn btn-primary" onClick={() => setEditing({})}>
          + New contact
        </button>
      </header>

      <Stats contacts={contacts} />

      <div className="toolbar">
        <input
          type="search"
          aria-label="Search contacts"
          placeholder="Search by name, company or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <ContactList
        contacts={filtered}
        onEdit={setEditing}
        onDelete={deleteContact}
        onStatusChange={changeStatus}
      />

      {editing && <ContactForm initial={editing} onSave={saveContact} onCancel={() => setEditing(null)} />}
    </main>
  )
}
