import { STATUSES, formatCurrency } from '../constants'

export default function ContactList({ contacts, onEdit, onDelete, onStatusChange }) {
  if (contacts.length === 0) {
    return <p className="empty">No matching contacts.</p>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Contact</th>
            <th>Status</th>
            <th className="num">Value</th>
            <th>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id}>
              <td>
                <strong>{c.name}</strong>
                {c.notes && <div className="muted small">{c.notes}</div>}
              </td>
              <td>{c.company || '—'}</td>
              <td>
                {c.email && <div><a href={`mailto:${c.email}`}>{c.email}</a></div>}
                {c.phone && <div className="muted small">{c.phone}</div>}
              </td>
              <td>
                <select
                  aria-label={`Status of ${c.name}`}
                  className={`badge badge-${c.status}`}
                  value={c.status}
                  onChange={(e) => onStatusChange(c.id, e.target.value)}
                >
                  {STATUSES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </td>
              <td className="num">{c.value !== '' ? formatCurrency(c.value) : '—'}</td>
              <td className="actions">
                <button className="btn btn-ghost" onClick={() => onEdit(c)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(c)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
