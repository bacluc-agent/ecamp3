import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export const resetPasswordRequestPageFixture = {
  resetPasswordRequestPage: async (
    { page }: { page: Page },
    use: (resetPasswordRequestPage: ResetPasswordRequestPage) => Promise<void>
  ) => {
    await use(new ResetPasswordRequestPage(page))
  },
}

export type ResetPasswordRequestPageFixtureType = {
  resetPasswordRequestPage: ResetPasswordRequestPage
}

export class ResetPasswordRequestPage {
  constructor(
    private readonly _page: Page,
    private readonly _passwordResetRequestForm = _page.locator('.sso--card form')
  ) {}

  @boxedStep
  async open() {
    await this._page.goto('/reset-password', { timeout: 30_000 })
    return this.loaded()
  }

  @boxedStep
  async loaded() {
    await expect(this._passwordResetRequestForm).toBeVisible()
    return this
  }

  get passwordResetRequestForm(): Locator {
    return this._passwordResetRequestForm
  }
}
