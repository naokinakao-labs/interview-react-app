import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

const renderApp = () => {
  render(<App />)
  return userEvent.setup()
}

const contactNames = () =>
  screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => row.querySelector('strong').textContent)

const rowOf = (name) => screen.getByText(name).closest('tr')

describe('App', () => {
  it('shows the sample contacts, newest first', () => {
    renderApp()
    expect(contactNames()).toEqual(['Michael Smith', 'Emily Johnson', 'Sarah Williams'])
  })

  it('filters by search text across name, company and email', async () => {
    const user = renderApp()
    const search = screen.getByRole('searchbox')

    await user.type(search, 'initech')
    expect(contactNames()).toEqual(['Sarah Williams'])

    await user.clear(search)
    await user.type(search, 'EMILY@')
    expect(contactNames()).toEqual(['Emily Johnson'])

    await user.clear(search)
    await user.type(search, 'nobody')
    expect(screen.getByText('No matching contacts.')).toBeInTheDocument()
  })

  it('filters by status', async () => {
    const user = renderApp()

    await user.selectOptions(screen.getByDisplayValue('All statuses'), 'won')

    expect(contactNames()).toEqual(['Sarah Williams'])
  })

  it('adds a new contact', async () => {
    const user = renderApp()

    await user.click(screen.getByRole('button', { name: '+ New contact' }))
    await user.type(screen.getByLabelText('Name *'), 'John Doe')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.queryByRole('heading', { name: 'New contact' })).not.toBeInTheDocument()
    expect(contactNames()[0]).toBe('John Doe')
    expect(contactNames()).toHaveLength(4)
  })

  it('edits an existing contact', async () => {
    const user = renderApp()

    await user.click(within(rowOf('Emily Johnson')).getByRole('button', { name: 'Edit' }))
    const name = screen.getByLabelText('Name *')
    await user.clear(name)
    await user.type(name, 'Emily Brown')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(contactNames()).toEqual(['Michael Smith', 'Emily Brown', 'Sarah Williams'])
  })

  it('changes the status from the list', async () => {
    const user = renderApp()

    await user.selectOptions(within(rowOf('Michael Smith')).getByRole('combobox'), 'lost')

    expect(screen.getByText('Lost: 1')).toBeInTheDocument()
    expect(screen.getByText('Lead: 0')).toBeInTheDocument()
  })

  it('deletes a contact after confirmation', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = renderApp()

    await user.click(within(rowOf('Michael Smith')).getByRole('button', { name: 'Delete' }))

    expect(window.confirm).toHaveBeenCalledWith('Delete Michael Smith?')
    expect(contactNames()).toEqual(['Emily Johnson', 'Sarah Williams'])
  })

  it('keeps the contact when deletion is cancelled', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    const user = renderApp()

    await user.click(within(rowOf('Michael Smith')).getByRole('button', { name: 'Delete' }))

    expect(contactNames()).toHaveLength(3)
  })
})
