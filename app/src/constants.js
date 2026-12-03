export const STATUSES = [
  { id: 'lead', label: 'Lead' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'negotiation', label: 'Negotiation' },
  { id: 'won', label: 'Customer' },
  { id: 'lost', label: 'Lost' },
]

export const appTitle = (env) => (env && env !== 'prd' ? `Example CRM - ${env}` : 'Example CRM')

export const statusLabel = (id) => STATUSES.find((s) => s.id === id)?.label ?? id

export const EMPTY_CONTACT = {
  name: '',
  company: '',
  email: '',
  phone: '',
  status: 'lead',
  value: '',
  notes: '',
}

export const SAMPLE_CONTACTS = [
  {
    id: '1',
    name: 'Emily Johnson',
    company: 'Acme Inc.',
    email: 'emily@acme.com',
    phone: '+1 555 111 2222',
    status: 'negotiation',
    value: 12000,
    notes: 'Interested in the annual plan.',
    createdAt: '2026-11-10T10:00:00.000Z',
  },
  {
    id: '2',
    name: 'Michael Smith',
    company: 'Globex',
    email: 'michael@globex.com',
    phone: '+1 555 333 4444',
    status: 'lead',
    value: 5000,
    notes: '',
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: '3',
    name: 'Sarah Williams',
    company: 'Initech',
    email: 'sarah@initech.com',
    phone: '+1 555 555 6666',
    status: 'won',
    value: 8000,
    notes: 'Contract signed.',
    createdAt: '2026-10-05T10:00:00.000Z',
  },
]

export const formatCurrency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    Number(n) || 0,
  )
