import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test('renders reset password request page', async ({ resetPasswordRequestPage }) => {
  await resetPasswordRequestPage.open()

  await expect(resetPasswordRequestPage.passwordResetRequestForm).toHaveScreenshot()
})
