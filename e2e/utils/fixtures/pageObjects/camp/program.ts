import { expect, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'
import { ESelect } from '@/utils/fixtures/components/eSelect'

export class CampProgram {
  constructor(
    private readonly _page: Page,
    private readonly _campId: string,
    private readonly _periodDescription: string,
    private readonly _periodSwitcherButton = _page.locator('.ec-period-switcher__button'),
    private readonly _selectPanel = _page.locator('.v-overlay--active:not(.v-dialog)'),
    private readonly _activeOverlay = _page.locator('.v-overlay--active'),
    private readonly _periodSwitcher = new ESelect(
      _periodSwitcherButton,
      _selectPanel,
      _selectPanel,
      _periodSwitcherButton,
      _page,
      (value) => _selectPanel.locator('.v-list-item').filter({ hasText: value })
    ),
    private readonly _createActivityButton = _page.locator('.fab--bottom_nav'),
    private readonly _createActivityDialog = _page.locator('.v-overlay--active.v-dialog'),
    private readonly _titleInput = _createActivityDialog.getByLabel('Titel'),
    private readonly _blockCategorySelectRoot = _createActivityDialog.locator(
      '[name="category"] .v-select'
    ),
    private readonly _blockCategorySelect = new ESelect(
      _blockCategorySelectRoot,
      _activeOverlay,
      _selectPanel,
      undefined,
      _page,
      (value) => _page.getByRole('option').filter({ hasText: value })
    ),
    private readonly _submitButton = _createActivityDialog.getByRole('button', {
      name: /Erstellen/i,
    })
  ) {}

  @boxedStep
  async goto() {
    await this._page.goto(`/camps/${this._campId}/program`)
    await this._periodSwitcher.open()
    await this._periodSwitcher.select(this._periodDescription)
    await expect(this._createActivityButton).toBeVisible()
    return this
  }

  @boxedStep
  async createActivity(title: string) {
    await this._createActivityButton.click()
    await this._titleInput.fill(title)
    await expect(this._blockCategorySelect.selectRoot).toBeVisible()
    await this._blockCategorySelect.open()
    await this._blockCategorySelect.select('Essen')
    await this._submitButton.click()
    await expect(this._createActivityDialog).toBeHidden()
    return this
  }
}
