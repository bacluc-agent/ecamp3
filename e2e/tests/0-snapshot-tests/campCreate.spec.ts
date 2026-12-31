import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test('renders create camp dialog', async ({ loginPage, camplistPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList()

  const dialog = await camplistPage.openCreateCampDialog()
  await expect(dialog.locator).toHaveScreenshot()

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(dialog.locator).toHaveScreenshot()
})
