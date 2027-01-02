import { test, expect } from '@playwright/test'
import { bipiUser, skilagerCampId } from '@/utils/constants'
import { loginAndSetCookie } from '@/utils/helpers'

const FEATURE_CHUNK_PATH = '/src/components/activity/ContentNode.vue'

test('renders the new version available dialog', async ({
  page,
  request,
  browserName,
}) => {
  if (browserName === 'webkit') {
    test.skip()
  }

  await loginAndSetCookie(page, request, bipiUser)
  await page.goto(`/camps/${skilagerCampId}/Skilager/program`)
  await expect(page.locator('.v-skeleton-loader')).toHaveCount(0)

  await page.route(FEATURE_CHUNK_PATH, (route) =>
    route.fulfill({ status: 404, contentType: 'text/plain', body: 'gone' })
  )
  await page.evaluate((path) => {
    void import(/* @vite-ignore */ path)
  }, FEATURE_CHUNK_PATH)

  const dialog = page.getByTestId('new-version-dialog')
  await expect(dialog).toBeVisible({ timeout: 30000 })
  await expect(page.getByTestId('new-version-update')).toBeVisible()
  await expect(page.getByTestId('new-version-continue')).toBeVisible()
  await expect(dialog).toHaveScreenshot('newVersionAvailable.png')
})
