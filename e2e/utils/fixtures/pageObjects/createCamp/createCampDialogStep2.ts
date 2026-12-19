import { expect, Locator, Page, Request } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'
import { ESelect } from '@/utils/fixtures/components/eSelect'
import { CampInfo } from '@/utils/fixtures/pageObjects/camp/admin/campInfo'

export type CreatedCampCallback = (campInfo: CampInfo) => void

const ALLOW_BUTTON_LABEL = 'Jetzt erlauben'
const CLOSE_BUTTON_LABEL = 'Schliessen'
const PREVIEW_HEADING = 'Vorschau der Lagervorlage'
const OTHER_PROTOTYPE_OPTION = 'Einstellungen von einem anderen Lager kopieren…'
const PASTE_BUTTON_TITLE = 'Kopierte Lagereinstellungen einfügen'
// one entry per separately loaded preview list of the GRGR camp
const COPIED_PREVIEW_ENTRIES = ['Lageraktivität', 'Coach OK', 'Pfadiheim']

export class CreateCampDialogStep2 {
  constructor(
    private readonly _page: Page,
    _createCampForm = _page.locator('form'),
    private readonly _prototypeSelect = new ESelect(
      _createCampForm.locator('div.v-input[data-testid="prototype-select"]')
    ),
    private readonly _createCampButton = _createCampForm.getByTestId(
      'create-camp-button'
    ),
    private readonly _allowClipboardAccessButton = _page.getByRole('button', {
      name: ALLOW_BUTTON_LABEL,
    }),
    private readonly _pasteCopiedPrototypeButton = _page.getByRole('button', {
      name: PASTE_BUTTON_TITLE,
    }),
    private readonly _closeClipboardInfoDialogButton = _page
      .locator('.v-overlay--active')
      .getByRole('button', { name: CLOSE_BUTTON_LABEL }),
    // frontend/src/locales/de.json
    private readonly _manualPrototypeUrlField = _page.getByLabel(
      'Link zum gewünschten Vorlage-Lager' // components.campCreate.campCreateStep2.prototypeCampUrl
    ),
    _previewBlock = _createCampForm.locator('.dashborder'),
    private readonly _previewContent = _previewBlock.locator('.v-list-item'),
    private readonly _previewHeading = _previewBlock.getByRole('heading', {
      name: PREVIEW_HEADING,
    }),
    private readonly _onCreatedCamp?: CreatedCampCallback,
    private readonly _noPrototypeAlert = _createCampForm.locator('.v-alert').filter({
      hasText: 'Achtung: Du hast "Keine Vorlage" ausgewählt.',
    })
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._prototypeSelect.selectRootElement).toBeVisible()
    return this
  }

  @boxedStep
  async selectPrototype(prototype: string) {
    await this._prototypeSelect.openSelect()
    await this._prototypeSelect.selectOption(prototype)
    return this
  }

  @boxedStep
  async selectOtherCampPrototype() {
    return this.selectPrototype(OTHER_PROTOTYPE_OPTION)
  }

  @boxedStep
  async grantClipboardRead() {
    await expect(this._allowClipboardAccessButton).toBeVisible({ timeout: 30_000 })
    await this._allowClipboardAccessButton.click({ timeout: 10_000 })
    return this
  }

  @boxedStep
  async pasteClipboardPrototype() {
    await this._pasteCopiedPrototypeButton.click()
    return this
  }

  @boxedStep
  async closeClipboardInfoDialog() {
    await expect(this._closeClipboardInfoDialogButton).toBeVisible()
    await this._closeClipboardInfoDialogButton.click({ timeout: 10_000 })
    await expect(this._closeClipboardInfoDialogButton).toBeHidden({ timeout: 10_000 })
    return this
  }

  @boxedStep
  async fillManualPrototypeUrl(url: string) {
    await this._manualPrototypeUrlField.fill(url)
    return this
  }

  @boxedStep
  async expectSelectedPrototype(selectedPrototypeName: string) {
    await expect(this._prototypeSelect.selectRootElement).toContainText(
      selectedPrototypeName,
      {
        timeout: 30_000,
      }
    )
    return this
  }

  @boxedStep
  async expectCopiedPrototype() {
    await this.expectSelectedPrototype('GRGR')
    await expect(this._previewHeading).toBeVisible({ timeout: 30_000 })
    await expect(this._previewContent.first()).toBeVisible({ timeout: 30_000 })
    for (const entry of COPIED_PREVIEW_ENTRIES) {
      await expect(this._previewContent.filter({ hasText: entry })).toBeVisible({
        timeout: 30_000,
      })
    }
    return this
  }

  @boxedStep
  async createCamp(onCreatedCamp = this._onCreatedCamp) {
    const isCreateCamp = (request: Request) =>
      request.method() === 'POST' && new URL(request.url()).pathname === '/api/camps'
    const waitForCreateCampRequest = this._page.waitForRequest(isCreateCamp, {
      timeout: 10_000,
    })
    const waitForCreateCampResponse = this._page.waitForResponse(
      (response) =>
        response.request().method() === 'POST' && isCreateCamp(response.request())
    )
    const [createCampRequest, createCampResponse] = await Promise.all([
      waitForCreateCampRequest,
      waitForCreateCampResponse,
      this._createCampButton.click(),
    ])
    expect(createCampResponse.ok()).toBe(true)
    const campPrototype = createCampRequest.postDataJSON().campPrototype

    const camp = await createCampResponse.json()
    const campId = camp.id
    if (!campId) {
      throw new Error('Could not extract camp id from create camp response')
    }

    const campInfo = new CampInfo(this._page, campId)
    onCreatedCamp?.(campInfo)
    await campInfo.loaded()
    return { campPrototype, campInfo }
  }

  get noPrototypeAlert(): Locator {
    return this._noPrototypeAlert
  }
}
