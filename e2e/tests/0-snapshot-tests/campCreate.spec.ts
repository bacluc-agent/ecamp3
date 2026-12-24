import { expect } from '@playwright/test'
import { bipiUser } from '@/utils/constants'
import { test } from '@/utils/etest'

test('renders create camp dialog', async ({ loginPage, camplistPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList(bipiUser)

  await camplistPage.openCreateCampDialog()

  await expect(page).toHaveURL('/camps/create')
  await expect(page.locator('.ec-content-card__content')).toHaveScreenshot()
})
