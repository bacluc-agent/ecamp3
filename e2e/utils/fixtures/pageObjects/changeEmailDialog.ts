import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class ChangeEmailDialog {
  constructor(
    private readonly _page: Page,
    private readonly _activator = _page
      .locator('.e-profile--email')
      .getByRole('button', { name: /Ändern/ }),
    private readonly _locator = _page.locator('.ec-dialog-form')
  ) {}

  @boxedStep
  async open() {
    await this._activator.click()
    await expect(this._locator).toBeVisible()
    return this
  }

  get locator(): Locator {
    return this._locator
  }
}
