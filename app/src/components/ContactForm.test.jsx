import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ContactForm from './ContactForm'

const renderForm = (initial = {}) => {
  const onSave = vi.fn()
  const onCancel = vi.fn()
  render(<ContactForm initial={initial} onSave={onSave} onCancel={onCancel} />)
  return { onSave, onCancel, user: userEvent.setup() }
}

describe('ContactForm', () => {
  it('shows the "New contact" title for a new contact', () => {
    renderForm()
    expect(screen.getByRole('heading', { name: 'New contact' })).toBeInTheDocument()
  })

  it('shows the "Edit contact" title and current values when editing', () => {
    renderForm({ id: '1', name: 'Emily Johnson', company: 'Acme Inc.' })

    expect(screen.getByRole('heading', { name: 'Edit contact' })).toBeInTheDocument()
    expect(screen.getByLabelText('Name *')).toHaveValue('Emily Johnson')
    expect(screen.getByLabelText('Company')).toHaveValue('Acme Inc.')
  })

  it('requires a name', async () => {
    const { onSave, user } = renderForm()

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByText('Name is required.')).toBeInTheDocument()
    expect(onSave).not.toHaveBeenCalled()
  })

  it('rejects an invalid email', async () => {
    const { onSave, user } = renderForm()

    await user.type(screen.getByLabelText('Name *'), 'John Doe')
    // Passes the browser's type="email" check but not the app's (no domain extension)
    await user.type(screen.getByLabelText('Email'), 'john@example')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByText('Invalid email.')).toBeInTheDocument()
    expect(onSave).not.toHaveBeenCalled()
  })

  it('saves a trimmed name and a numeric value', async () => {
    const { onSave, user } = renderForm()

    await user.type(screen.getByLabelText('Name *'), '  John Doe  ')
    await user.type(screen.getByLabelText('Email'), 'john@example.com')
    await user.selectOptions(screen.getByLabelText('Status'), 'won')
    await user.type(screen.getByLabelText('Value ($)'), '2500')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'John Doe', email: 'john@example.com', status: 'won', value: 2500 }),
    )
  })

  it('calls onCancel when cancelled', async () => {
    const { onCancel, onSave, user } = renderForm()

    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(onCancel).toHaveBeenCalledOnce()
    expect(onSave).not.toHaveBeenCalled()
  })
})
