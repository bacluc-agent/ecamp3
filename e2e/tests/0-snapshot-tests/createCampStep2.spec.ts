import { expect } from '@playwright/test'
import { grgrCampId } from '@/utils/constants'
import { test } from '@/utils/etest'

const copiedCampUrl = `http://localhost:3000/camps/${grgrCampId}/GRGR/dashboard`

test.describe('create camp step 2', () => {
  test('renders no prototype selection', async ({ openCreateCampStep2 }) => {
    const createCampDialogStep2 = await openCreateCampStep2()
    await createCampDialogStep2.selectPrototype('Keine Vorlage')
    await expect(
      createCampDialogStep2.locator.locator('div.v-input[data-testid="prototype-select"]')
    ).toBeVisible()
    await createCampDialogStep2.expectSelectedPrototype('Keine Vorlage')
    await expect(createCampDialogStep2.noPrototypeAlert).toBeVisible()
    const noPrototypeHint = createCampDialogStep2.locator.getByText(
      'Keine Kategorien, Blockvorlagen, Blockstatus, Material- und Checklisten aus einer Lagervorlage kopieren',
      { exact: true }
    )
    await expect(noPrototypeHint).toBeVisible()
    await expect(noPrototypeHint).not.toHaveClass(/slide-y-transition/)

    await expect(createCampDialogStep2.locator).toHaveScreenshot('no-prototype.png')
  })

  test('renders J+S prototype selection', async ({ openCreateCampStep2 }) => {
    const createCampDialogStep2 = await openCreateCampStep2()
    await createCampDialogStep2.selectPrototype('J+S Lager ab 2027')
    await expect(
      createCampDialogStep2.locator.locator('div.v-input[data-testid="prototype-select"]')
    ).toBeVisible()
    await createCampDialogStep2.expectSelectedPrototype('J+S Lager ab 2027')
    await expect(createCampDialogStep2.locator).toContainText('J+S-Aktivität')
    await expect(createCampDialogStep2.locator).toContainText('In Planung')
    await expect(createCampDialogStep2.locator).toContainText('Baumarkt')
    const jsPrototypeHint = createCampDialogStep2.locator.getByText(
      'Kopiere Kategorien, Blockvorlagen, Blockstatus und Materiallisten von dieser Lagervorlage',
      { exact: true }
    )
    await expect(jsPrototypeHint).toBeVisible()
    await expect(jsPrototypeHint).not.toHaveClass(/slide-y-transition/)

    await expect(createCampDialogStep2.locator).toHaveScreenshot('js-prototype.png')
  })

  test('renders prototype copied from another camp', async ({
    clipboardStub,
    openCreateCampStep2,
  }) => {
    await clipboardStub.readFailure()
    const createCampDialogStep2 = await openCreateCampStep2()
    await createCampDialogStep2.selectOtherCampPrototype()
    await createCampDialogStep2.grantClipboardRead()
    await clipboardStub.expectReadSettled('rejected')
    await createCampDialogStep2.closeClipboardInfoDialog()
    await createCampDialogStep2.fillManualPrototypeUrl(copiedCampUrl)
    await expect(
      createCampDialogStep2.locator.locator('div.v-input[data-testid="prototype-select"]')
    ).toBeVisible()
    await createCampDialogStep2.expectCopiedPrototype()

    await expect(createCampDialogStep2.locator).toHaveScreenshot(
      'other-camp-prototype.png'
    )
  })
})
