import { expect, test } from '@playwright/test'

const rowOf = (page, name) => page.getByRole('row').filter({ hasText: name })

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('creates a contact', async ({ page }) => {
  await page.getByRole('button', { name: '+ New contact' }).click()
  await page.getByLabel('Name *').fill('John Doe')
  await page.getByLabel('Company').fill('Umbrella')
  await page.getByLabel('Email').fill('john@umbrella.com')
  await page.getByLabel('Value ($)').fill('3000')
  await page.getByRole('button', { name: 'Save' }).click()

  const row = rowOf(page, 'John Doe')
  await expect(row).toContainText('Umbrella')
  await expect(row).toContainText('$3,000')
})

test('edits a contact', async ({ page }) => {
  await rowOf(page, 'Emily Johnson').getByRole('button', { name: 'Edit' }).click()
  await page.getByLabel('Name *').fill('Emily Brown')
  await page.getByRole('button', { name: 'Save' }).click()

  await expect(rowOf(page, 'Emily Brown')).toBeVisible()
  await expect(rowOf(page, 'Emily Johnson')).toHaveCount(0)
})

test('filters contacts by search and status', async ({ page }) => {
  await page.getByRole('searchbox').fill('globex')
  await expect(page.getByRole('row')).toHaveCount(2)
  await expect(rowOf(page, 'Michael Smith')).toBeVisible()

  await page.getByRole('searchbox').fill('')
  await page.getByRole('combobox').first().selectOption('won')
  await expect(page.getByRole('row')).toHaveCount(2)
  await expect(rowOf(page, 'Sarah Williams')).toBeVisible()
})

test('deletes a contact', async ({ page }) => {
  page.once('dialog', (dialog) => dialog.accept())
  await rowOf(page, 'Michael Smith').getByRole('button', { name: 'Delete' }).click()

  await expect(rowOf(page, 'Michael Smith')).toHaveCount(0)
  await expect(page.getByText('Contacts', { exact: true }).locator('..')).toContainText('2')
})
