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
    private readonly _createPeriodButton = _page.getByRole('button', {
      name: /Lagerabschnitt erstellen/i,
    }),
    private readonly _contentGroup = _page
      .locator('.ec-content-group')
      .filter({ has: _createPeriodButton }),
    private readonly _deleteMenuItem = _page
      .locator('.v-overlay--active')
      .getByText('Löschen', { exact: true }),
    private readonly _createPeriodDialog = _page.locator('.v-overlay--active'),
    private readonly _descriptionInput = _createPeriodDialog.getByLabel('Beschreibung'),
    private readonly _startDateInput = _createPeriodDialog.getByLabel('Von'),
    private readonly _endDateInput = _createPeriodDialog.getByLabel('Bis'),
    private readonly _submitButton = _createPeriodDialog.getByRole('button', {
      name: /Erstellen/i,
    })
  ) {}

  @boxedStep
  async goto() {
    await this._page.goto(`/camps/${this._campId}/admin/info`)
    await expect(this._createPeriodButton).toBeVisible()
    return this
  }

  private periodRow(description: string) {
    return this._contentGroup.getByRole('listitem').filter({ hasText: description })
  }

  private periodTitle(row: Locator) {
    return row.locator('.v-list-item-title')
  }

  private actionsMenuButton(row: Locator) {
    return row
      .getByRole('button')
      .filter({ has: this._page.locator('.mdi-dots-vertical') })
  }

  private periodListItem(description: string) {
    return new PeriodListItem(
      this.actionsMenuButton(this.periodRow(description)),
      this._deleteMenuItem
    )
  }

  @boxedStep
  async onlyPeriodDescription() {
    const periods = this._contentGroup.getByRole('listitem')
    await expect(periods).toHaveCount(1)
    return this.periodTitle(periods).innerText()
  }

  @boxedStep
  async create(description: string, start: Date, end: Date) {
    await this._createPeriodButton.click()
    await this._descriptionInput.fill(description)
    await this._startDateInput.fill(unpaddedDate(start))
    await this._endDateInput.fill(unpaddedDate(end))
    // Typing unpadded makes the debounced parse reformat the field to DD.MM.YYYY.
    await expect(this._startDateInput).toHaveValue(paddedDate(start))
    await expect(this._endDateInput).toHaveValue(paddedDate(end))
    await this._submitButton.click()
    await expect(this.periodRow(description)).toBeVisible()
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
    const item = this.periodListItem(description)
    await item.openActionsMenu()
    await item.chooseDelete()
    return new DialogDeletePeriod(this._page)
  }

  async expectVisible(description: string) {
    await expect(this.periodRow(description)).toBeVisible()
    return this
  }

  async expectNotToExist(description: string) {
    await expect(this.periodRow(description)).toHaveCount(0)
    return this
  }
}
