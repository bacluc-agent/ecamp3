import { expect, Page } from '@playwright/test'
import { test } from '@/utils/etest'

const loadInvitationList = async (page: Page) => {
  await page.goto('/invitations')
  await page.waitForURL('/invitations')

  return page.getByRole('main').getByRole('list')
}

test('renders invitations list', async ({ loginPage, page }) => {
  await loginPage.open()
  await loginPage.loginToCampList()
  const invitationList = await loadInvitationList(page)
  await expect(invitationList).toBeVisible()
  await expect(invitationList).toContainText('Lorem ipsum')
  await expect(invitationList).toHaveScreenshot()
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test('renders invitations list', async ({ loginPage, page }) => {
    await loginPage.open()
    await loginPage.loginToCampList()
    const invitationList = await loadInvitationList(page)
    await expect(invitationList).toBeVisible()
    await expect(invitationList).toContainText('Lorem ipsum')
    await expect(invitationList).toHaveScreenshot()
  })
})
