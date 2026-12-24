import { expect } from '@playwright/test'
import { bipiUser } from '@/utils/constants'
import { test } from '@/utils/etest'

test('renders camp list', async ({ page, loginPage, camplistPage }) => {
  await loginPage.open()
  await loginPage.loginToCampList(bipiUser)
  await camplistPage.goto()

  await expect(page.locator('.ec-content-card__content')).toHaveScreenshot()
})
