import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export const registerPageFixture = {
  registerPage: async (
    { page }: { page: Page },
    use: (registerPage: RegisterPage) => Promise<void>
  ) => {
    await use(new RegisterPage(page))
  },
}

export type RegisterPageFixtureType = {
  registerPage: RegisterPage
}

export class RegisterPage {
  constructor(
    private readonly _page: Page,
    private readonly _content = _page.locator('.sso--card')
  ) {}

  @boxedStep
  async open() {
    await this._page.goto('/register')
    return this.loaded()
  }

  @boxedStep
  async loaded() {
    await this._page.waitForURL('/register')
    await expect(this._content).toBeVisible()
    return this
  }

  get locator(): Locator {
    return this._content
  }
}
