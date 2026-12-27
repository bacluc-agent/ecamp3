import { test } from '@/utils/etest'
import { expect } from '@playwright/test'

test('renders dashboard page', async ({ loginPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList()
  await page.goto('/camps/3c79b99ab424/GRGR/dashboard')

  const content = page.locator('.ec-content-card__content')
  await expect(content).toBeVisible()
  await expect(content.locator('.v-skeleton-loader')).toHaveCount(0)
  await expect(content).toHaveScreenshot()
})
