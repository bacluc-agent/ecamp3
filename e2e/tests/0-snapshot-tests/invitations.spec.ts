import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test('renders invitations page', async ({ loginPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList()
  await page.goto('/invitations')
  await page.waitForURL('/invitations')

  await expect(page.locator('.ec-content-card__content')).toHaveScreenshot()
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test('renders invitations page', async ({ loginPage, page }) => {
    await loginPage.open()
    await loginPage.loginToCampList()
    await page.goto('/invitations')
    await page.waitForURL('/invitations')

    await expect(page.locator('.ec-content-card__content')).toHaveScreenshot()
  })
})
