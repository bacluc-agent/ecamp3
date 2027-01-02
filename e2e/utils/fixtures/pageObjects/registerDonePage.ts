import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export const registerDonePageFixture = {
  registerDonePage: async (
    { page }: { page: Page },
    use: (registerDonePage: RegisterDonePage) => Promise<void>
  ) => {
    await use(new RegisterDonePage(page))
  },
}

export type RegisterDonePageFixtureType = {
  registerDonePage: RegisterDonePage
}

export class RegisterDonePage {
  constructor(
    private readonly _page: Page,
    private readonly _card = _page.locator('.sso--card'),
    private readonly _successAlert = _card.getByRole('alert')
  ) {}

  @boxedStep
  async open() {
    await this._page.goto('/register-done', { timeout: 30_000 })
    return this.loaded()
  }

  @boxedStep
  async loaded() {
    await expect(this._card).toBeVisible()
    await expect(this._successAlert).toBeVisible()
    return this
  }

  get locator(): Locator {
    return this._card
  }
}
