import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SAMPLE_CONTACTS } from '../constants'
import Stats from './Stats'

const statValue = (label) => screen.getByText(label).nextElementSibling

describe('Stats', () => {
  it('shows totals for the given contacts', () => {
    render(<Stats contacts={SAMPLE_CONTACTS} />)

    expect(statValue('Contacts')).toHaveTextContent('3')
    expect(statValue('Open pipeline')).toHaveTextContent('$17,000')
    expect(statValue('Won')).toHaveTextContent('$8,000')
  })

  it('shows the count per status', () => {
    render(<Stats contacts={SAMPLE_CONTACTS} />)

    expect(screen.getByText('Lead: 1')).toBeInTheDocument()
    expect(screen.getByText('Negotiation: 1')).toBeInTheDocument()
    expect(screen.getByText('Customer: 1')).toBeInTheDocument()
    expect(screen.getByText('Lost: 0')).toBeInTheDocument()
  })

  it('shows zeros when there are no contacts', () => {
    render(<Stats contacts={[]} />)

    expect(statValue('Contacts')).toHaveTextContent('0')
    expect(statValue('Open pipeline')).toHaveTextContent('$0')
    expect(statValue('Won')).toHaveTextContent('$0')
  })
})
