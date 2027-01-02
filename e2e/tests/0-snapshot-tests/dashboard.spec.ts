import { test } from '@/utils/etest'
import { expect } from '@playwright/test'

test('renders dashboard page', async ({ loginPage, dashboardPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList()
  await page.getByRole('link', { name: /^GRGR nach 2027(?:\s|$)/ }).click()

  await dashboardPage.loaded()
  await expect(dashboardPage.content).toBeVisible()
  await expect(dashboardPage.content).toHaveScreenshot()
})
