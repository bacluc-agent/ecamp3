import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'
import { DialogDeletePeriod } from '@/utils/fixtures/pageObjects/camp/admin/dialogDeletePeriod'

export class PeriodList {
  constructor(
    private readonly _page: Page,
    private readonly _campId: string,
    private readonly _createButton = _page.getByRole('button', {
      name: /Lagerabschnitt erstellen/i,
    }),
    private readonly _contentGroup = _page
      .locator('.ec-content-group')
      .filter({ has: _createButton })
  ) {}

  @boxedStep
  async goto() {
    await this._page.goto(`/camps/${this._campId}/admin/info`)
    await expect(this._createButton).toBeVisible()
    return this
  }

  private period(description: string) {
    return this._contentGroup.getByRole('listitem').filter({ hasText: description })
  }

  @boxedStep
  async onlyPeriodDescription() {
    const periods = this._contentGroup.getByRole('listitem')
    await expect(periods).toHaveCount(1)
    return periods.locator('.v-list-item-title').innerText()
  }

  @boxedStep
  async create(description: string, start: Date, end: Date) {
    await this._createButton.click()
    const dialog = this._page.locator('.v-overlay--active')
    await dialog.getByLabel('Beschreibung').fill(description)
    await dialog.getByLabel('Von').fill(start.toLocaleDateString('de-CH'))
    await dialog.getByLabel('Bis').fill(end.toLocaleDateString('de-CH'))
    await expect(dialog.getByLabel('Von')).toHaveValue(start.toLocaleDateString('de-CH'))
    await expect(dialog.getByLabel('Bis')).toHaveValue(end.toLocaleDateString('de-CH'))
    // BasePicker debounces parsing by 500ms; wait before submitting so dates are not empty.
    await this._page.waitForTimeout(600)
    await dialog.getByRole('button', { name: /Erstellen/i }).click()
    await expect(this.period(description)).toBeVisible()
    return this
  }

  @boxedStep
  async openDelete(description: string, { waitForPrompt = true } = {}) {
    const item = this.period(description)
    await item.getByRole('button').click()
    await this._page
      .locator('.v-overlay--active')
      .getByText('Löschen', { exact: true })
      .click()
    const dialog = new DialogDeletePeriod(this._page)
    if (waitForPrompt) {
      await dialog.loaded()
    } else {
      await expect(dialog.deleteButton).toBeVisible()
    }
    return dialog
  }

  async expectVisible(description: string) {
    await expect(this.period(description)).toBeVisible()
    return this
  }

  async expectHidden(description: string) {
    await expect(this.period(description)).toBeHidden()
    return this
  }
}
