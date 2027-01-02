import { test } from '@/utils/etest'
import { expect } from '@playwright/test'

test('renders registration completion page', async ({ registerDonePage }) => {
  await registerDonePage.open()

  await expect(registerDonePage.locator).toHaveScreenshot()
})
