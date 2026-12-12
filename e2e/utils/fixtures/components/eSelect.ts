import { expect, Locator } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class ESelect {
  constructor(
    private readonly _selectRootElement: Locator,
    private readonly _selectActivator = _selectRootElement.locator(
      'input[aria-expanded]'
    ),
    private readonly _page = _selectRootElement.page(),
    private readonly _optionForName = (optionName: string) =>
      _page.getByRole('option', { name: optionName, exact: true })
  ) {}

  @boxedStep
  async openSelect() {
    await this._selectRootElement.click()
    await expect(this._selectActivator).toHaveAttribute('aria-expanded', 'true')
    return this
  }

  @boxedStep
  async selectOption(optionName: string) {
    const optionLocator = this._optionForName(optionName)
    await expect(optionLocator).toBeVisible()
    await optionLocator.click()
    await expect(this._selectActivator).toHaveAttribute('aria-expanded', 'false')
    return this
  }

  get selectRootElement(): Locator {
    return this._selectRootElement
  }
}
