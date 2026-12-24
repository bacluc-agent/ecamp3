import { test } from '@/utils/etest'
import { expect } from '@playwright/test'
import { grgrCampId } from '@/utils/constants'

test('renders desktop camp upper navigation', async ({
  page,
  loginPage,
  campUpperNavigation,
}) => {
  await loginPage.open()
  await loginPage.loginToCampList()
  await page.goto(`/camps/${grgrCampId}`)
  await expect(page).toHaveURL(`/camps/${grgrCampId}/GRGR/dashboard`)
  await campUpperNavigation.loaded()

  await expect(campUpperNavigation.locator).toHaveScreenshot()
})
