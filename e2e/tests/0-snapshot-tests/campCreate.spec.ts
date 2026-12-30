import { expect } from '@playwright/test'
import { test } from '@/utils/etest'
import { CreateCampDialogStep1 } from '@/utils/fixtures/pageObjects/createCamp/createCampDialogStep1'

test('renders create camp dialog', async ({ loginPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList()

  const dialog = new CreateCampDialogStep1(page)
  await dialog.goto()
  await expect(dialog.locator).toHaveScreenshot()

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(dialog.locator).toHaveScreenshot()
})
