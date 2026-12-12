import { expect, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class DialogCategoryCreate {
  constructor(
    private readonly _page: Page,
    _categoryCreateDialogOverlay = _page.locator('.v-overlay--active'),
    private readonly _shortNameInput = _categoryCreateDialogOverlay.locator(
      '[name="short"] input'
    ),
    private readonly _categoryNameInput = _categoryCreateDialogOverlay.locator(
      '[name="name"] input'
    ),
    private readonly _createCategoryButton = _categoryCreateDialogOverlay.getByRole(
      'button',
      {
        name: /Erstellen/i,
      }
    )
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._shortNameInput).toBeVisible({ timeout: 10000 })
    return this
  }

  @boxedStep
  async fillCategoryForm(shortName: string, categoryName: string) {
    await this._shortNameInput.fill(shortName)
    await this._categoryNameInput.fill(categoryName)
    return this
  }

  @boxedStep
  async createCategory() {
    await this._createCategoryButton.click()
    // App navigates to category detail page after creation
    await this._page.waitForURL('**/camps/**/category/**', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    })
  }
}
