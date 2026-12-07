import { expect, Locator } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class ESelect {
  constructor(
    private readonly _selectRoot: Locator,
    private readonly _selectOpenLocator = _selectRoot
      .page()
      .locator('.v-overlay--active'),
    private readonly _selectClosedLocator = _selectRoot
      .page()
      .locator('.v-overlay--active:not(.v-dialog)'),
    private readonly _activator = _selectRoot.locator('input[aria-expanded]'),
    private readonly _page = _selectRoot.page(),
    private readonly _option = (value: string) =>
      _page.getByRole('option', { name: value, exact: true })
  ) {}

  @boxedStep
  async open() {
    await this._selectRoot.click()
    await expect(this._activator).toHaveAttribute('aria-expanded', 'true')
    return this
  }

  @boxedStep
  async select(value: string) {
    const option = this._option(value)
    await expect(option).toBeVisible()
    await option.click()
    await expect(this._activator).toHaveAttribute('aria-expanded', 'false')
    return this
  }

  get selectRoot(): Locator {
    return this._selectRoot
  }
}
