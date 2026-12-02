import { useState } from 'react'
import { EMPTY_CONTACT, STATUSES } from '../constants'

export default function ContactForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY_CONTACT, ...initial })
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Name is required.')
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return setError('Invalid email.')
    onSave({ ...form, name: form.name.trim(), value: form.value === '' ? '' : Number(form.value) })
  }

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2>{initial?.id ? 'Edit contact' : 'New contact'}</h2>

        <div className="form-grid">
          <label>
            Name *
            <input value={form.name} onChange={update('name')} autoFocus />
          </label>
          <label>
            Company
            <input value={form.company} onChange={update('company')} />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={update('email')} />
          </label>
          <label>
            Phone
            <input value={form.phone} onChange={update('phone')} />
          </label>
          <label>
            Status
            <select value={form.status} onChange={update('status')}>
              {STATUSES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Value ($)
            <input type="number" min="0" value={form.value} onChange={update('value')} />
          </label>
          <label className="full">
            Notes
            <textarea rows="3" value={form.notes} onChange={update('notes')} />
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </div>
      </form>
    </div>
  )
}
