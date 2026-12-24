import { test } from '@/utils/etest'
import { expect } from '@playwright/test'

test('renders resend activation page', async ({ page }) => {
  await page.goto('/resend-activation')

  await expect(page.locator('.sso--card form')).toHaveScreenshot()
})
