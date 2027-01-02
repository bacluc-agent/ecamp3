import { expect } from '@playwright/test'
import { bipiUserId } from '@/utils/constants'
import { test } from '@/utils/etest'

test('renders account activation error page', async ({ page }) => {
  const card = page.locator('.sso--card')

  await page.goto(`/activate/${bipiUserId}/invalid-activation-key`, {
    timeout: 30_000,
  })

  await expect(card.locator('h1')).toBeVisible()
  await expect(card.locator('.v-progress-circular')).toHaveCount(0)
  await expect(card.locator('[role="alert"]')).toBeVisible()

  await expect(card).toHaveScreenshot()

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(card.locator('[role="alert"]')).toBeVisible()
  await expect(card.locator('.v-progress-circular')).toHaveCount(0)

  await expect(card).toHaveScreenshot()
})
