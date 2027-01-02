import { expect } from '@playwright/test'
import { mobileViewport } from '@/utils/constants'
import { test } from '@/utils/etest'

test('renders invitations page', async ({ loginPage }) => {
  await loginPage.open()
  const campListPage = await loginPage.loginToCampList()
  const invitationListPage = await campListPage.openInvitations()

  await expect(invitationListPage.content).toHaveScreenshot()
})

test.describe('mobile', () => {
  test.use({ viewport: mobileViewport })

  test('renders invitations page', async ({ loginPage }) => {
    await loginPage.open()
    const campListPage = await loginPage.loginToCampList()
    const invitationListPage = await campListPage.openInvitations()

    await expect(invitationListPage.content).toHaveScreenshot()
  })
})
