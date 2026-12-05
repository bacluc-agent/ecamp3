import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'
import { DialogDeletePeriod } from '@/utils/fixtures/pageObjects/camp/admin/dialogDeletePeriod'

const pad2 = (value: number) => String(value).padStart(2, '0')

const unpaddedDate = (date: Date) =>
  `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`

const paddedDate = (date: Date) =>
  `${pad2(date.getDate())}.${pad2(date.getMonth() + 1)}.${date.getFullYear()}`

class PeriodListItem {
  constructor(
    private readonly _actionsMenuButton: Locator,
    private readonly _deleteMenuItem: Locator
  ) {}

  @boxedStep
  async openActionsMenu() {
    await this._actionsMenuButton.click()
    return this
  }

  @boxedStep
  async chooseDelete() {
    await this._deleteMenuItem.click()
    return this
  }
}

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

  private item(description: string) {
    const period = this.period(description)
    return new PeriodListItem(
      period
        .getByRole('button')
        .filter({ has: this._page.locator('.mdi-dots-vertical') }),
      this._page.locator('.v-overlay--active').getByText('Löschen', { exact: true })
    )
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
    await dialog.getByLabel('Von').fill(unpaddedDate(start))
    await dialog.getByLabel('Bis').fill(unpaddedDate(end))
    // Typing unpadded makes the debounced parse reformat the field to DD.MM.YYYY.
    await expect(dialog.getByLabel('Von')).toHaveValue(paddedDate(start))
    await expect(dialog.getByLabel('Bis')).toHaveValue(paddedDate(end))
    await dialog.getByRole('button', { name: /Erstellen/i }).click()
    await expect(this.period(description)).toBeVisible()
    return this
  }

  @boxedStep
  async openDelete(description: string) {
    const dialog = await this.openDeleteDialog(description)
    await dialog.loaded()
    return dialog
  }

  @boxedStep
  async openLastPeriodDelete(description: string) {
    const dialog = await this.openDeleteDialog(description)
    await expect(dialog.deleteButton).toBeVisible()
    return dialog
  }

  private async openDeleteDialog(description: string) {
    const item = this.item(description)
    await item.openActionsMenu()
    await item.chooseDelete()
    return new DialogDeletePeriod(this._page)
  }

  async expectVisible(description: string) {
    await expect(this.period(description)).toBeVisible()
    return this
  }

  async expectNotToExist(description: string) {
    await expect(this.period(description)).toHaveCount(0)
    return this
  }
}
