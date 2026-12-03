import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SAMPLE_CONTACTS } from '../constants'
import ContactList from './ContactList'

const [emily] = SAMPLE_CONTACTS

const renderList = (contacts = [emily]) => {
  const handlers = { onEdit: vi.fn(), onDelete: vi.fn(), onStatusChange: vi.fn() }
  render(<ContactList contacts={contacts} {...handlers} />)
  return { ...handlers, user: userEvent.setup() }
}

describe('ContactList', () => {
  it('shows a message when there are no contacts', () => {
    renderList([])
    expect(screen.getByText('No matching contacts.')).toBeInTheDocument()
  })

  it('shows the contact details', () => {
    renderList()
    const row = screen.getByText('Emily Johnson').closest('tr')

    expect(within(row).getByText('Acme Inc.')).toBeInTheDocument()
    expect(within(row).getByRole('link', { name: 'emily@acme.com' })).toHaveAttribute('href', 'mailto:emily@acme.com')
    expect(within(row).getByText('$12,000')).toBeInTheDocument()
    expect(within(row).getByRole('combobox')).toHaveValue('negotiation')
  })

  it('calls onEdit and onDelete with the contact', async () => {
    const { onEdit, onDelete, user } = renderList()

    await user.click(screen.getByRole('button', { name: 'Edit' }))
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(onEdit).toHaveBeenCalledWith(emily)
    expect(onDelete).toHaveBeenCalledWith(emily)
  })

  it('calls onStatusChange with the id and the new status', async () => {
    const { onStatusChange, user } = renderList()

    await user.selectOptions(screen.getByRole('combobox'), 'won')

    expect(onStatusChange).toHaveBeenCalledWith(emily.id, 'won')
  })
})
