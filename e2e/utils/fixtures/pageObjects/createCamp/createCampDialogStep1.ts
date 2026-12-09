import { expect, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'
import {
  CreatedCampCallback,
  CreateCampDialogStep2,
} from '@/utils/fixtures/pageObjects/createCamp/createCampDialogStep2'

export class CreateCampDialogStep1 {
  constructor(
    private readonly _page: Page,
    _createCampForm = _page.locator('form'),
    private readonly _campTitleInput = _createCampForm.locator(
      '[data-testid="create-camp-title-input"] input'
    ),
    private readonly _startDateInput = _createCampForm.locator(
      '[data-testid="start-date-picker"] input'
    ),
    private readonly _endDateInput = _createCampForm.locator(
      '[data-testid="end-date-picker"] input'
    ),
    private readonly _nextStepButton = _createCampForm.getByTestId(
      'create-camp-next-step'
    )
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._campTitleInput).toBeVisible()
    await expect(this._startDateInput).toBeVisible()
    await expect(this._endDateInput).toBeVisible()
    return this
  }

  @boxedStep
  async fillForm(start: Date, end: Date, title: string) {
    await this._campTitleInput.fill(title)
    await this._startDateInput.fill(start.toLocaleDateString('de-CH'))
    await this._endDateInput.fill(end.toLocaleDateString('de-CH'))
    return this
  }

  @boxedStep
  async goToNextStep(onCreatedCamp?: CreatedCampCallback) {
    await this._nextStepButton.click()
    const createCampDialogStep2 = new CreateCampDialogStep2(
      this._page,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      onCreatedCamp
    )
    await createCampDialogStep2.loaded()
    return createCampDialogStep2
  }
}
