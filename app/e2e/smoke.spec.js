import { expect, test } from '@playwright/test'
import { appTitle } from '../src/constants.js'

test('the app loads and shows the environment title', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  const response = await page.goto('/')

  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(appTitle(process.env.APP_ENV))
  await expect(page.getByRole('table')).toBeVisible()
  expect(errors).toEqual([])
})
