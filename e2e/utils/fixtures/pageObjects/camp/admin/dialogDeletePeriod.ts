import { expect, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class DialogDeletePeriod {
  constructor(
    private readonly _page: Page,
    private readonly _dialogOverlay = _page.locator('.v-overlay--active'),
    private readonly _promptInput = _dialogOverlay.locator('[name="promptText"] input'),
    private readonly _deleteButton = _dialogOverlay.getByRole('button', {
      name: /Löschen/i,
    }),
    // The explanation paragraph also mentions "Zeitplaneinträge"; the warning is the last one.
    private readonly _scheduleEntryWarning = _dialogOverlay
      .getByText(/Zeitplaneinträge/)
      .last(),
    private readonly _lastPeriodWarning = _dialogOverlay.getByText(
      /letzte Lagerabschnitt kann nicht gelöscht werden/i
    ),
    private readonly _cancelButton = _dialogOverlay
      .locator('.v-card-actions')
      .getByRole('button', { name: /Abbrechen/i })
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._promptInput).toBeVisible()
    return this
  }

  get scheduleEntryWarning() {
    return this._scheduleEntryWarning
  }

  get deleteButton() {
    return this._deleteButton
  }

  get promptInput() {
    return this._promptInput
  }

  get lastPeriodWarning() {
    return this._lastPeriodWarning
  }

  @boxedStep
  async fillPrompt(description: string) {
    await this._promptInput.fill(description)
    return this
  }

  @boxedStep
  async close() {
    await this._cancelButton.click()
    return this
  }

  @boxedStep
  async submit() {
    await this._deleteButton.click()
    return this
  }
}
