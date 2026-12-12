import { expect, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class DialogDeleteCamp {
  static readonly DELETE_CAMP_DIALOG_LOCATOR =
    '.v-overlay--active:has([name="promptText"])'

  constructor(
    private readonly _page: Page,
    _deleteCampDialogOverlay = _page.locator(DialogDeleteCamp.DELETE_CAMP_DIALOG_LOCATOR),
    private readonly _campTitlePromptInput = _deleteCampDialogOverlay.locator(
      '[name="promptText"] input'
    ),
    private readonly _deleteCampButton = _deleteCampDialogOverlay.getByRole('button', {
      name: /Löschen/i,
    })
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._campTitlePromptInput).toBeVisible({ timeout: 20_000 })
    return this
  }

  @boxedStep
  async fillPrompt(campTitle: string) {
    await this._campTitlePromptInput.fill(campTitle)
    return this
  }

  @boxedStep
  async confirmDeleteCamp() {
    const deleteResponse = this._page.waitForResponse(
      (response) =>
        response.request().method() === 'DELETE' &&
        /\/api\/camps\/[^/]+$/.test(new URL(response.url()).pathname)
    )
    await this._deleteCampButton.click()
    expect((await deleteResponse).ok()).toBe(true)
    await this._page.waitForURL(/\/camps$/, { timeout: 15000 })
  }
}
