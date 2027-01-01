import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test.use({ viewport: { width: 1280, height: 1000 } })

test('renders register page', async ({ registerPage }) => {
  await registerPage.open()

  await expect(registerPage.locator).toHaveScreenshot()
})
