import { STATUSES, formatCurrency } from '../constants'

export default function Stats({ contacts }) {
  const pipeline = contacts
    .filter((c) => c.status !== 'won' && c.status !== 'lost')
    .reduce((sum, c) => sum + (Number(c.value) || 0), 0)
  const won = contacts.filter((c) => c.status === 'won').reduce((sum, c) => sum + (Number(c.value) || 0), 0)

  return (
    <section className="stats">
      <div className="stat">
        <span className="stat-label">Contacts</span>
        <span className="stat-value">{contacts.length}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Open pipeline</span>
        <span className="stat-value">{formatCurrency(pipeline)}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Won</span>
        <span className="stat-value">{formatCurrency(won)}</span>
      </div>
      <div className="stat stat-wide">
        <span className="stat-label">By status</span>
        <div className="status-counts">
          {STATUSES.map((s) => (
            <span key={s.id} className={`badge badge-${s.id}`}>
              {s.label}: {contacts.filter((c) => c.status === s.id).length}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
