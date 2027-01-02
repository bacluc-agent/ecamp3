import { expect } from '@playwright/test'
import { test } from '@/utils/etest'
import { loginAndSetCookie } from '@/utils/helpers'
import { bipiUser } from '@/utils/constants'
import { ChangeEmailDialog } from '@/utils/fixtures/pageObjects/changeEmailDialog'

test('renders change email dialog', async ({ page, request }) => {
  await loginAndSetCookie(page, request, bipiUser)
  await page.goto('/profile')

  const changeEmailDialog = new ChangeEmailDialog(page)
  await changeEmailDialog.open()

  await expect(changeEmailDialog.locator).toHaveScreenshot()
})
