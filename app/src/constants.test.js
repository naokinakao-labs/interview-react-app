import { describe, expect, it } from 'vitest'
import { appTitle, formatCurrency, statusLabel } from './constants'

describe('appTitle', () => {
  it.each(['dev', 'qa', 'stg'])('appends the %s environment', (env) => {
    expect(appTitle(env)).toBe(`Example CRM - ${env}`)
  })

  it('omits the environment in prd', () => {
    expect(appTitle('prd')).toBe('Example CRM')
  })

  it('omits the environment when it is not set', () => {
    expect(appTitle(undefined)).toBe('Example CRM')
  })
})

describe('statusLabel', () => {
  it('returns the label for a known status', () => {
    expect(statusLabel('won')).toBe('Customer')
  })

  it('falls back to the id for an unknown status', () => {
    expect(statusLabel('unknown')).toBe('unknown')
  })
})

describe('formatCurrency', () => {
  it('formats as US dollars without decimals', () => {
    expect(formatCurrency(12000)).toBe('$12,000')
    expect(formatCurrency(1234.6)).toBe('$1,235')
  })

  it('treats empty or invalid values as zero', () => {
    expect(formatCurrency('')).toBe('$0')
    expect(formatCurrency('abc')).toBe('$0')
  })
})
